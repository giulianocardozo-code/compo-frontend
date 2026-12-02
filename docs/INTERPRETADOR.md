# COMPO — Interpretador

Implementação: `engine/src/interpretador.mjs` · Semântica de execução: [LANGUAGE-SPEC.md §7](LANGUAGE-SPEC.md#7-semântica-de-execução) · Limites: [§8](LANGUAGE-SPEC.md#8-limites-de-execução) · Erros: `EXE001`–`EXE015` em [ERROS.md](ERROS.md)

## Uso

**Em lote** (testes, correção automática de exercícios):

```js
const { executar } = criarCompiladorPadrao();
const r = executar(codigo, { entradas: ['18'], semente: 1, limites: { maxPassos: 100000 } });
r.ok      // false se houve erro de execução
r.saida   // tudo que o programa escreveu
r.erro    // erro fatal didático (código, mensagem, dica, linha) ou null
r.avisos  // entradas inválidas (EXE010), que não encerram o programa
r.fase    // 'sintaxe' | 'semantica' (nada foi executado) | 'execucao'
```

**Interativo** (console da interface): `criarExecucao(ast, opcoes)` devolve um gerador de eventos.

```js
const exec = criarExecucao(compilar(codigo).ast);
let r = exec.next();
while (!r.done) {
  const e = r.value;
  if (e.tipo === 'saida') console.mostrar(e.texto);
  if (e.tipo === 'entrada') resposta = await console.pedir(e.nome, e.tipoDado);   // o programa está pausado
  r = exec.next(e.tipo === 'entrada' ? resposta : undefined);
}
```

| Evento | Quando | Campos |
|---|---|---|
| `saida` | `escreva` | `texto` (já com `\n` se houver quebra) |
| `entrada` | `leia` | `nome` (`idade`, `v[2]`), `tipoDado`, `linha` — responda com `next(linha)` |
| `entrada-invalida` | valor digitado não serve | `erro` (EXE010); o pedido se repete |
| `passo` | antes de cada comando, só com `emitirPassos` | `linha`, `variaveis: [{nome, tipo, valor}]` |
| `fim` / `erro` | último evento | `passos` (e `erro`) |

Só se executa uma AST **anotada pela semântica** (`compilar(...).ok === true`). `executar` do compilador já garante isso.

## Arquitetura

Interpretador de árvore (*tree-walking*) sobre a AST anotada. Ele não reanalisa nada: usa `tipoResolvido` para escolher entre aritmética inteira e real e para formatar a saída, `simbolo` para achar variáveis e `tamanhos` para criar vetores.

- **Geradores.** Comandos são geradores (`function*`), o que permite pausar em `leia` e no passo a passo sem threads, callbacks ou reescrita de código. Expressões que **não** chamam subprogramas são avaliadas por uma função síncrona rápida; só as que chamam funções do aluno (que podem ter `leia` dentro) usam a versão geradora.
- **Variáveis** são caixas `{ v }` em um `Map` por chamada (chave: o símbolo da semântica). `undefined` significa *sem valor* (`EXE003`). Parâmetros `ref` compartilham a caixa do chamador, inclusive uma posição de vetor (caixa com *getter/setter*). Vetores e matrizes são arrays JS passados por referência.
- **Controle de fluxo** por sinais devolvidos pelos comandos (`interrompa`, `continue`, `retorne`), sem exceções.
- **Nomes de aluno nunca viram propriedades de objeto**: a resolução usa o símbolo, não o texto, então `constructor`, `toString` ou `__proto__` como nomes de variáveis são inofensivos (testado).

## Limites e segurança

O código do aluno só enxerga a própria AST: não há acesso a arquivos, rede, processos nem variáveis de ambiente, porque a linguagem não tem comandos para isso. Cada limite gera um erro didático:

| Recurso | Padrão | Erro |
|---|---|---|
| Passos (comandos e voltas de laço) | 5.000.000 | EXE004 |
| Tempo (sem contar a espera por `leia`) | 5 s | EXE011 |
| Recursão | 400 | EXE005 |
| Elementos de vetor / células de matriz | 100.000 / 1.000.000 | EXE012 |
| Linhas / caracteres de saída | 10.000 / 1.000.000 | EXE012 |
| Tamanho de um texto | 1.000.000 | EXE012 |
| Linhas de entrada consumidas | 1.000 | EXE012 |

Todos são configuráveis (`limites`). O relógio é injetável (`agora`) para testes; a semente de `aleatorio` também.

**Importante para a produção:** o tempo e os passos são verificados de forma cooperativa, dentro do próprio interpretador. Isso basta para loops do aluno, mas um *bug do interpretador* poderia travar o processo. No servidor ou no navegador, execute-o em um **Worker/processo isolado** com *timeout* externo (ver SECURITY.md, a escrever na fase de backend).

## Decisões registradas

- **Recursão máxima de 400 (e não 1.000).** *Problema:* geradores aninhados consomem pilha nativa; medimos ~590 chamadas no pior caso. *Alternativas:* aumentar a pilha (`--stack-size`, Worker com `stackSizeMb`; não portátil); máquina de pilha explícita (sem limite, mas reescreve o interpretador); reduzir o limite. *Decisão:* 400, com rede de segurança que converte o estouro de pilha nativo em `EXE005` (testado com limite de 10⁷). *Consequência:* recursões didáticas típicas (fatorial, Fibonacci, soma até 300) funcionam; uma recursão linear de 1.000 níveis, não. Revisitar se os exercícios exigirem mais.
- **Elementos de vetor nascem sem valor.** Coerente com variáveis simples e mais didático (o esquecimento de inicializar aparece como erro explicativo, não como zeros silenciosos).
- **Espera por entrada não conta no tempo.** O gerador desconta o intervalo entre pedir e receber o valor.
- **Entrada inválida não encerra.** `EXE010` é aviso e o `leia` repete; o limite de 1.000 linhas de entrada evita repetição infinita.
- **Inteiros seguros.** Toda operação inteira é verificada contra ±(2⁵³−1) (`EXE008`); `^` inteiro usa quadrados sucessivos com a mesma verificação (nada de resultados arredondados em silêncio).
- **Real inválido é erro** (`EXE013`), em vez de mostrar `Infinity` ou `NaN` a iniciantes.

## O que fica para depois

- **Modo passo a passo na interface:** o gancho `emitirPassos` já existe e entrega linha + variáveis; falta o painel (fase do editor). Para mostrar também a *condição* avaliada (`idade >= 18 → verdadeiro`) será preciso emitir eventos de avaliação.
- **Pontos de interrupção, execução reversível e visualização de vetores.**
- **Máquina de pilha explícita**, se for necessário mais que 400 níveis de recursão.
