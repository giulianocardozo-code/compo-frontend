# COMPO — Prompts para o Google AI Studio (modo Build)

Use **um prompt por vez**, na ordem. Cada um assume que o anterior está funcionando. Antes de enviar o próximo, rode o checklist do `PASSO-A-PASSO.md`.

| # | Prompt | O que entrega |
|---|---|---|
| 1 | Base | Editor, painel "Entenda este comando", executar e console |
| 2 | Exercícios e correção didática | Desafios, verificação por testes, dicas progressivas, feedback positivo |
| 3 | Passo a passo | Execução linha a linha com estado das variáveis |
| 4 | Progresso e níveis | XP, níveis, dashboard local |
| 5 | Polimento | Responsividade, acessibilidade, blocos visuais |
| ✱ | Prompts de conserto | Para quando a IA errar |

---

## PROMPT 1 — Base (copie tudo entre as linhas)

````text
Você é um engenheiro front-end sênior e designer de UX educacional. Construa o front-end do COMPO, uma plataforma para ensinar lógica de programação a estudantes do ensino médio e universitários usando "Português Estruturado" (uma linguagem em português parecida com pseudocódigo). A interface inteira deve estar em português do Brasil.

O repositório importado já contém o MOTOR da linguagem em `src/compo/`. O motor é pronto, testado e NÃO deve ser reescrito.

## REGRAS INEGOCIÁVEIS

1. NÃO modifique, renomeie nem recrie nada dentro de `src/compo/` (compo-engine.js, compo-engine.d.ts, exercicios.json). Apenas importe: `import * as compo from './compo/compo-engine.js'`. Leia `src/compo/compo-engine.d.ts` antes de começar: é o contrato completo da API (tipos e comentários).
2. O app é 100% client-side. Não crie backend, não use a API Gemini, não peça chave de API, não use rede.
3. NÃO implemente lexer, parser, interpretador, lista de comandos ou textos de ajuda por conta própria. Tudo isso vem do motor (`compo.compilar`, `compo.criarExecucao`, `compo.biblioteca`, `compo.entradaNaPosicao`, `compo.sugestoes`, `compo.tokenizar`).
4. O aluno nunca recebe a resposta pronta de um exercício. O app ensina a pensar: erros e dicas explicam, não corrigem.
5. Código do aluno nunca roda na thread principal: use um Web Worker (detalhes abaixo).

## VISÃO GERAL DA TELA (desktop ≥ 1100px)

```
┌───────────────────────────────────────────────────────────────┐
│ COMPO        Meu progresso        Nível: Aprendiz       Perfil │  cabeçalho
├──────────────┬────────────────────────────┬───────────────────┤
│ EXPLICAÇÃO   │ EDITOR                     │ ENTENDA ESTE      │
│ (aba lateral │ (CodeMirror 6)             │ COMANDO           │
│ vazia por    │                            │                   │
│ ora; veja    │                            │                   │
│ "Etapa 2")   ├────────────────────────────┤                   │
│              │ [▶ Executar] [■ Parar]     │                   │
│              │ [⏭ Passo a passo*] [💡 Corrigir*] │            │
├──────────────┴────────────────────────────┴───────────────────┤
│ CONSOLE / RESULTADO  (abas: Console · Problemas)               │
└───────────────────────────────────────────────────────────────┘
* desabilitados nesta etapa, com tooltip "em breve"
```

- Três colunas redimensionáveis (divisores arrastáveis); a coluna esquerda pode ficar recolhida por enquanto, mas reserve o espaço e o componente (`PainelExercicio`) para a próxima etapa.
- Em telas menores que 1100px, vire abas: Editor · Comando · Console, com o Editor aberto por padrão e a barra de ações sempre visível.
- Estilo: limpo, moderno, acolhedor para iniciantes, sem excesso de elementos. Tema claro por padrão e alternância para escuro (guardar a escolha em localStorage dentro de try/catch). Fonte monoespaçada de qualidade no editor (JetBrains Mono ou Fira Code, via Google Fonts). Cores com bom contraste (WCAG AA). Use Tailwind se já estiver no projeto.
- Logo: "COMPO" em texto, com um subtítulo discreto "Português Estruturado".

## EDITOR (CodeMirror 6)

Use CodeMirror 6 (`@codemirror/state`, `@codemirror/view`, `@codemirror/commands`, `@codemirror/autocomplete`, `@codemirror/lint`, `@codemirror/language`). Não use Monaco.

1. **Numeração de linhas**, linha ativa destacada, `bracketMatching`, tab = 4 espaços (Tab indenta, Shift+Tab desindenta), sem quebra automática de linha por padrão (rolagem horizontal).
2. **Syntax highlighting** com decorações geradas a partir de `compo.tokenizar(texto).tokens` (um ViewPlugin que recalcula quando o documento muda). Cores por tipo de token:
   - PALAVRA_CHAVE: cor pela categoria da entrada da biblioteca: `compo.biblioteca.indice.porToken[token.valor][0].id` → `compo.entradaPorId(id).categoria`. Use famílias de cor distintas para: estrutura (`inicio`, `fim`, `algoritmo`), entrada-saida (`leia`, `escreva`), tipos-de-dados (`inteiro`, `real`, `texto`, `caractere`, `logico`), condicionais (`se`, `entao`, `senao`, `fimse`, `escolha`...), repeticao (`enquanto`, `para`, `repita`...), modularizacao (`funcao`, `procedimento`, `retorne`, `ref`...), operadores lógicos (`e`, `ou`, `nao`).
   - IDENTIFICADOR com `embutida: true`: cor de função; demais identificadores: cor neutra.
   - INTEIRO/REAL, TEXTO/CARACTERE, LOGICO (`verdadeiro`/`falso`), OPERADOR, DELIMITADOR, COMENTARIO (cinza, itálico).
   - ERRO: sublinhado ondulado vermelho.
3. **Autocomplete**: fonte customizada que lê a palavra antes do cursor e chama `compo.sugestoes(prefixo, { nivelMaximo: 6, limite: 10 })`. Cada item tem `rotulo`, `insertText`, `eSnippet`, `categoria`, `detalhe`. Mostre o `detalhe` como descrição na lista. Itens com `eSnippet: true` inserem o modelo com pontos de parada: converta a sintaxe `${1:texto}` e `$0` do motor para a API de snippets do CodeMirror (`snippet()` do `@codemirror/autocomplete`: `${1:texto}` já é aceito; troque `$0` por `${}`). Ative o autocomplete ao digitar e com Ctrl+Espaço. Mostre também uma sugestão do tipo "Você quis dizer `leia`?" quando o aluno digita algo parecido com uma palavra reservada (use `compo.sugerirPalavra`).
4. **Indentação automática** ao pressionar Enter: copie a indentação da linha anterior e some 4 espaços se a linha anterior (sem comentário) começa com uma destas palavras: `se`, `senao`, `enquanto`, `para`, `repita`, `escolha`, `caso`, `outrocaso`, `inicio`, `funcao`, `procedimento`. Ao digitar uma palavra de fechamento em uma linha que só tem espaços antes dela (`fimse`, `senao`, `fimenquanto`, `fimpara`, `ate`, `fimescolha`, `caso`, `outrocaso`, `fimfuncao`, `fimprocedimento`, `fim`), reduza a indentação em 4 espaços. Ignore maiúsculas e acentos (use `compo.tokenizar` para ler a primeira palavra da linha, não regex).
5. **Destaque de erros**: a cada mudança no texto, com debounce de 400 ms, chame `compo.compilar(texto)` e transforme `erros` em diagnósticos do `@codemirror/lint` usando `inicio`/`fim` (deslocamentos no texto). Mensagem do diagnóstico = `erro.mensagem`. Severidade `error`. Se `erro.inicio` for nulo, marque a linha inteira (`erro.linha`). Enquanto o texto estiver vazio, não mostre erros.
6. O editor começa com este código de exemplo (modo "trecho", sem `inicio/fim`):

```
// Bem-vindo ao COMPO! Escreva seu algoritmo aqui.
inteiro idade
escreva "Quantos anos você tem?"
leia idade

se idade >= 18 entao
    escreva "Maior de idade"
senao
    escreva "Menor de idade"
fimse
```

7. Salve o texto do editor em localStorage (try/catch; se falhar, continue sem salvar) e restaure ao abrir.

## PAINEL "ENTENDA ESTE COMANDO" (coluna direita)

Reage à posição do cursor: a cada mudança de seleção (com debounce de 120 ms) chame `compo.entradaNaPosicao(texto, posicaoDoCursor)`. Se devolver uma entrada, mostre estas seções, com os títulos exatos:

- Cabeçalho: nome em maiúsculas (`entrada.nome`), um selo com o nível (`entrada.nivelNome`) e a categoria.
- **O que faz?** → `resumo`
- **Estrutura** → `sintaxe`, em bloco de código monoespaçado
- **Exemplo** → `exemplo.codigo` em bloco de código com `exemplo.explicacao` abaixo e dois botões: "Copiar" e "Inserir no editor" (insere no cursor)
- **O que acontece?** → `oQueAcontece`
- **Conceito relacionado** → `conceito`
- **Erros comuns** (seção recolhível, fechada por padrão) → lista com `erro`, um selo do `tipoErro` (Sintaxe, Semântico, Lógico, Conceitual, Estratégia) e a `dica`
- **Veja também** → `relacionados`: chips clicáveis que abrem aquela entrada no painel (`compo.entradaPorId`)
- Mais exemplos: se `exemplosExtras` tiver itens, uma seção "Mais exemplos" recolhível com título, código e explicação.

Quando o cursor não está em nada explicável, mostre um **navegador de comandos**: campo de busca (filtra por nome, resumo e tokens, sem acento) e lista agrupada por nível (`nivelNome`) e depois por categoria, mostrando `nome` e `resumo`; clicar abre a entrada. Um botão "Voltar à lista" retorna do detalhe ao navegador. Entradas com `status: "v2"` aparecem com o selo "Em breve" e sem o botão "Inserir no editor".

Renderize os textos que contêm crases (`assim`) como código inline. Não renderize HTML vindo dos dados; trate-os como texto.

## EXECUÇÃO E CONSOLE

**Botão ▶ Executar** (atalho Ctrl+Enter / Cmd+Enter):
1. Chame `compo.compilar(texto)`. Se `ok` for falso, NÃO execute: abra a aba "Problemas" e mostre os erros (veja abaixo).
2. Se ok, inicie o Web Worker, limpe o console, mostre "▶ Executando..." esmaecido e rode.
3. Ao terminar, mostre "Programa finalizado." (esmaecido) ou, em caso de erro de execução, o cartão de erro.

**Botão ■ Parar**: só habilitado durante a execução; chama `worker.terminate()` e escreve "Programa interrompido." no console. Cada execução cria um worker novo.

**Web Worker** (`src/workers/executor.worker.ts`, módulo): importa o motor e recebe mensagens.
- Entrada: `{ tipo: 'executar', codigo: string }` e depois, a cada pedido de entrada, `{ tipo: 'resposta', texto: string }`.
- Saída (postMessage): `{ tipo: 'saida', texto }` (agrupe: junte vários textos e envie no máximo a cada 50 ms, e sempre antes de uma entrada, de um erro ou do fim), `{ tipo: 'entrada', nome, tipoDado, linha }`, `{ tipo: 'aviso', erro }`, `{ tipo: 'fim', passos }`, `{ tipo: 'erro', erro }`.
- Lógica: `const r = compo.compilar(codigo)`; se `!r.ok`, envie `{ tipo: 'erro-compilacao', erros: r.erros, fase: r.fase }` e pare. Senão `const exec = compo.criarExecucao(r.ast)`. Faça um laço sobre `exec.next(valor)`: eventos `saida` e `entrada-invalida` (→ 'aviso') seguem para a thread principal; ao receber um evento `entrada`, envie-o e PARE de avançar o gerador; quando chegar a mensagem `resposta`, continue com `exec.next(texto)`. O motor já tem limites de passos, tempo (5 s, sem contar a espera pela digitação), recursão e saída: não crie limites próprios, só trate o evento `erro`.
- Configure o worker pelo mecanismo padrão do bundler (por exemplo, `new Worker(new URL('./workers/executor.worker.ts', import.meta.url), { type: 'module' })` no Vite).

**Console** (aba "Console", fundo escuro mesmo no tema claro, fonte monoespaçada):
- Mostra a saída do programa exatamente como recebida (preserve espaços e quebras de linha).
- Quando chega um evento `entrada`, mostre o rótulo `Digite um valor para {nome} ({tipoDado}):` e, na linha logo abaixo, um campo de texto com prefixo `>` e foco automático. Enter envia (`{ tipo: 'resposta', texto }`), o texto digitado fica gravado na tela como `> valor` e o campo desaparece. Traduza `tipoDado` para: inteiro → "número inteiro", real → "número real", texto → "texto", caractere → "um caractere", logico → "verdadeiro ou falso".
- Eventos `aviso` (entrada inválida, `erro.mensagem`) aparecem em amarelo logo abaixo do valor digitado, e o campo de entrada reaparece em seguida (o motor repete o pedido; chegará um novo evento `entrada`).
- Rolagem automática para o fim (a menos que o aluno tenha rolado para cima).
- Botão "Limpar console".

**Erros de execução** (evento `erro`): cartão vermelho suave no console com: título (`erro.titulo`), mensagem (`erro.mensagem`), dica (`erro.dica`) em destaque amarelo-claro com o ícone 💡, e a linha (`Linha {erro.linha}`) clicável, que move o cursor do editor para ela e destaca a linha por 2 segundos. Nunca mostre pilha de chamadas nem texto técnico em inglês.

**Aba "Problemas"** (erros de compilação): cartões iguais aos acima, um por erro, ordenados por linha, com selo do tipo ("Sintaxe" ou "Semântico"). Se `fase === 'sintaxe'`, mostre abaixo uma linha explicativa: "Corrija primeiro os erros de escrita; depois eu mostro os de tipos e declarações." Se `truncado`, acrescente "Há mais erros; corrija estes primeiro." Quando não houver erros e o texto não estiver vazio, mostre "Nenhum problema encontrado ✓". Mostre um contador de problemas na aba.

## ESTRUTURA DE ARQUIVOS SUGERIDA

```
src/
  compo/                 ← NÃO MEXER
  components/  Header, PainelExercicio (placeholder), Editor, PainelComando, NavegadorComandos, Console, Problemas, BarraDeAcoes
  editor/      destaque.ts, autocompletar.ts, indentacao.ts, diagnosticos.ts
  workers/     executor.worker.ts
  hooks/       useExecucao.ts, useCursor.ts
  App.tsx
```

## CRITÉRIOS DE ACEITE (confira antes de terminar)

1. O código de exemplo roda: pede a idade, mostra "Maior de idade" para 20 e "Menor de idade" para 15.
2. Digitar `lei` mostra `leia` no autocomplete; escolher `se` insere o modelo com pontos de parada e o aluno navega com Tab.
3. Apagar o `entao` do `se` sublinha o erro e a aba Problemas explica em português com a dica.
4. Cursor sobre `leia` mostra "O que faz?" do LEIA; cursor sobre `idade` na linha do `se` mostra o SE.
5. Um laço infinito (`enquanto verdadeiro faca` + `fimenquanto`) termina com erro didático sem travar a página; o botão Parar também funciona.
6. Digitar texto no lugar de número em um `leia` de inteiro mostra o aviso amarelo e pede de novo.
7. Recarregar a página restaura o código.
8. Nenhum arquivo de `src/compo/` foi alterado.

## FORA DO ESCOPO NESTA ETAPA (não implemente; deixe os botões desabilitados)

Exercícios, correção didática, passo a passo, gamificação, login, backend. Eles virão em prompts seguintes.
````

---

## PROMPT 2 — Exercícios e correção didática

````text
Etapa 2 do COMPO. Mantenha tudo da etapa anterior funcionando e NÃO modifique `src/compo/`.

Os desafios estão em `src/compo/exercicios.json` (leia o arquivo e a chave `comparacao`). Importe-o como dado (`import exercicios from './compo/exercicios.json'`). Cada exercício tem: id, ordem, nivel, titulo, enunciado (Markdown simples), objetivosDeAprendizagem, raciocinio (7 perguntas, cada uma com uma `pista`), comandosEnvolvidos (ids da biblioteca), dicas (3), codigoInicial, xpBase, casosDeTeste (entradas, saida, oculto) e feedbackPositivo.

## 1. Painel de exercício (coluna esquerda, componente `PainelExercicio`)

- Seletor de desafio no topo (lista numerada com título; concluídos com ✓; os de nível mais alto só ficam "bloqueados" visualmente se o anterior não foi concluído, mas o aluno pode abrir qualquer um clicando em "Abrir mesmo assim").
- Mostra título, selo de nível, **enunciado** (renderize Markdown simples: negrito, `código inline`, blocos de código; sem HTML bruto) e **objetivos de aprendizagem** como lista.
- Aba "Planejar" (padrão ao abrir um desafio novo): as 7 perguntas de raciocínio, uma por vez ou como lista, cada uma com um campo de texto livre para o aluno anotar e um botão "Ver uma pista" que revela a `pista` daquela pergunta. As anotações são salvas por desafio (localStorage, try/catch). O aluno pode pular o planejamento ("Ir direto para o código"), mas o app incentiva: uma frase "Planejar antes de programar ajuda a errar menos."
- Cada desafio tem seu próprio código salvo; trocar de desafio troca o conteúdo do editor (use `codigoInicial` na primeira vez). Existe um botão "Modo livre" que volta ao editor livre da etapa 1.

## 2. Verificar solução

Novo botão **✓ Verificar** na barra de ações (ativo só com um desafio aberto). Para cada caso de `casosDeTeste`, execute o código do aluno no Web Worker (um worker novo por caso, com entradas pré-definidas, sem pedir nada ao aluno) usando `compo.executarCodigo(codigo, { entradas: caso.entradas, semente: 1, limites: { maxPassos: 200000, maxMs: 1500 } })` DENTRO do worker (adicione uma mensagem `{ tipo: 'testar', codigo, entradas }` que responde `{ tipo: 'resultado-teste', resultado }`). Compare `resultado.saida` com `caso.saida` ignorando espaços no fim de cada linha e linhas em branco no fim.

Se houver erros de compilação, não rode os testes: mostre a aba Problemas.

Mostre o resultado em uma lista:
- Casos visíveis: "Caso 1: entrada `3, 4` → esperado `7` → seu resultado `8`" (✓ ou ✗). Para falha mostre esperado e obtido lado a lado.
- Casos ocultos: apenas "Caso oculto 1: ✓ / ✗", sem revelar entrada nem saída.
- Se um caso terminou com erro de execução (`resultado.erro`), mostre o cartão de erro didático desse caso.

## 3. Correção didática: botão 💡 Corrigir meu código

NÃO corrige o código sozinho. Funciona em **níveis de pistas progressivas**: cada clique em "Preciso de mais uma pista" revela o próximo nível, e os níveis já vistos continuam visíveis. Registre quantos níveis foram usados por desafio (para o XP, etapa 4).

Situação A — há erros de compilação (use o primeiro erro): use `compo.dicasDoErro(erro, texto)` que devolve até 4 níveis (`nivel`, `titulo`, `texto`, `codigo?`, `entradaId?`):
- Nível 1 "Pense nisto" (pergunta), Nível 2 "Uma dica" (a `dica` do erro, e destaque a linha no editor), Nível 3 "Entenda o comando" (com botão "Abrir no painel de comandos" usando `entradaId`), Nível 4 "Um exemplo parecido" (mostra o `codigo`, rotulado claramente como EXEMPLO, não como a solução).
- Nível 5 "Mostrar a correção": só aparece depois do nível 4 e depois de uma confirmação ("Tem certeza? Tentar de novo sozinho rende mais XP."). NESTA ETAPA o nível 5 apenas mostra o texto: "Peça ajuda ao seu professor ou volte ao nível 3. A correção automática ainda não está disponível." (não implemente solução automática).

Situação B — compila, mas algum teste falhou (erro lógico): níveis:
1. Pergunta: "Para a entrada `X`, o que o seu algoritmo deveria mostrar? E o que ele mostrou?" (para casos ocultos use apenas "Em algum caso especial, o seu algoritmo não se comportou como esperado. Que valores extremos ou especiais você testou?").
2. Mostre esperado × obtido do primeiro caso visível que falhou, e destaque o comando relacionado: abra no painel o primeiro item de `comandosEnvolvidos` que o aluno usou.
3. A dica 1 do desafio (`dicas[0]`).
4. A dica 2 (`dicas[1]`).
5. A dica 3 (`dicas[2]`).

Situação C — compila e todos passam: mostre "Seu código já está correto 🎉" e leve ao feedback positivo.

Os botões de dica nunca penalizam de forma agressiva: o texto deve ser sempre encorajador ("Errar faz parte de aprender.").

## 4. Feedback positivo

Quando todos os casos passam: modal ou cartão destacado com: o texto `feedbackPositivo` do desafio; a lista "Comandos que você usou:" calculada a partir de `compo.tokenizar(texto).tokens` (palavras-chave únicas → `compo.entradaPorId(...)`.nome, ignorando `inicio`/`fim`); quantas dicas o aluno usou ("Você resolveu sem dicas! 🌟" ou "Você usou N dica(s). Tudo bem: o importante é entender."); o XP ganho (a etapa 4 define as regras; por enquanto mostre `xpBase`); e botões "Próximo desafio" e "Continuar editando". Marque o desafio como concluído (localStorage).

## Critérios de aceite

1. Abrir "Soma de dois números", escrever `inteiro a, b` / `leia a, b` / `escreva a + b` e clicar em Verificar: todos os casos passam e aparece o feedback positivo.
2. No desafio "Média e aprovação", usar `>` em vez de `>=` faz o caso `7, 7` falhar; o botão 💡 conduz pelos níveis sem mostrar a correção.
3. Casos ocultos não revelam entrada nem saída.
4. Um laço infinito dentro de um teste não trava a página.
5. Planejamento e código de cada desafio são lembrados ao recarregar.
````

---

## PROMPT 3 — Passo a passo

````text
Etapa 3 do COMPO: o modo "Executar passo a passo". Mantenha tudo funcionando; NÃO modifique `src/compo/`.

O motor emite eventos de passo quando se chama `compo.criarExecucao(ast, { emitirPassos: true })`:
`{ tipo: 'passo', linha: number, variaveis: [{ nome, tipo, valor }] }`, emitido ANTES de cada comando executar. `valor` é texto pronto para exibir, `null` se a variável ainda não tem valor, ou um array (vetor; matriz = array de arrays; elementos `null` = sem valor). Os demais eventos (`saida`, `entrada`, `entrada-invalida`, `fim`, `erro`) são os mesmos de antes.

1. Ative o botão **⏭ Passo a passo**. Ao clicar: compile; se houver erros, mostre Problemas; senão inicie um worker em modo passo a passo (mensagem `{ tipo: 'executar', codigo, passoAPasso: true }`).
2. No modo passo a passo o worker NÃO continua sozinho depois de um evento `passo`: ele envia o evento e espera a mensagem `{ tipo: 'proximo' }` para avançar (o mesmo mecanismo da espera por `entrada`). Eventos `saida` continuam sendo enviados normalmente.
3. Barra de controle (aparece no lugar de Executar): **Próximo passo** (atalho F10 ou Seta →), **Executar até o fim** (continua sem pausar, ignorando os eventos `passo`), **Reiniciar** e **Parar**.
4. No editor, destaque a **linha atual** com um fundo forte e uma seta na margem (decoração de linha do CodeMirror). A linha destacada é a do comando que VAI executar. Role o editor para mantê-la visível. O editor fica somente leitura durante o passo a passo.
5. Novo painel **"Estado atual"** (substitui temporariamente o painel de comandos ou fica como aba na coluna direita): tabela com nome, tipo e valor de cada variável. Variáveis sem valor mostram "?" em cinza. Destaque (fundo amarelo que some em 1 s) as variáveis cujo valor mudou desde o passo anterior. Vetores aparecem como `[1, 2, ?]` e matrizes como grade pequena.
6. Mostre também, acima da tabela, **"Linha atual"**: o texto da linha, em fonte monoespaçada. E um histórico compacto "Passos executados: N".
7. Texto narrado do passo, curto e em português, derivado do tipo de comando da linha atual (use `compo.tokenizar` na linha para achar a primeira palavra-chave): ex.: `leia` → "Esperando você digitar um valor"; `se`/`enquanto` → "Avaliando a condição"; `escreva` → "Mostrando no console". Não invente resultados de condições: se quiser mostrar a condição (VERDADEIRO/FALSO), faça isso no passo SEGUINTE, deduzindo pela próxima linha executada (entrou no bloco ou pulou), e rotule como "Resultado da condição (deduzido): VERDADEIRO".
8. Ao terminar, mostre "Programa finalizado" e o valor final das variáveis; permita voltar ao modo normal.

Critérios de aceite: no exemplo da idade, os passos percorrem as linhas na ordem certa; `idade` aparece como "?" até o `leia`; as linhas do `senao` são puladas quando a condição é verdadeira; o botão "Executar até o fim" funciona e o passo a passo nunca trava a página (laço infinito → Parar).
````

---

## PROMPT 4 — Progresso, XP e níveis

````text
Etapa 4 do COMPO: gamificação com propósito pedagógico. Mantenha tudo funcionando; NÃO modifique `src/compo/`. Guarde tudo em localStorage (try/catch; sem backend) em um único módulo `progresso.ts` com funções puras testáveis e um hook `useProgresso`.

**Regra de ouro:** a gamificação reforça aprendizagem, não velocidade. NUNCA dê pontos por rapidez.

1. **XP por desafio** (a base é `xpBase` do exercício):
   - Concluído: 100% do XP base na primeira conclusão. Repetir o mesmo desafio não dá XP de novo.
   - Dicas: cada nível de pista usado reduz 10% (máximo −40%); nunca zera. Ver apenas a "Planejar > pista" não reduz.
   - Bônus de autonomia: +20% se concluiu sem nenhuma dica.
   - Bônus de persistência: +10% se houve pelo menos uma verificação com falha antes do acerto (valorizar quem corrige o próprio erro).
   - Bônus de comando novo: +5 XP por palavra-chave que o aluno usa pela primeira vez em um programa que passou nos testes.
   - Mostre o cálculo detalhado no feedback positivo ("XP base 70, +20% sem dicas, +10% persistência…").
2. **Níveis** (use `compo.biblioteca.meta.niveis`: Aprendiz, Codificador, Dev Ninja, Dev Samurai, Dev Jedi, Mestre dos Algoritmos). Limites de XP: 0, 150, 400, 800, 1400, 2200. O cabeçalho mostra o nível atual, uma barra de progresso até o próximo e o XP. Ao subir de nível, uma celebração discreta (sem bloquear a tela) com a descrição das competências do novo nível (`competencias`).
3. **Dashboard "Meu progresso"** (página/painel aberto pelo link do cabeçalho):
   - Barras de progresso por tema, como na especificação: Entrada e saída, Variáveis, Condicionais, Repetição, Funções. O percentual de cada tema = proporção de comandos daquele tema (use `compo.biblioteca.entradas` filtradas por `categoria`, apenas `status: "mvp"`) que o aluno já usou em programas aprovados.
   - Comandos dominados × comandos que ainda não usou (listas).
   - Erros mais frequentes: registre o `codigo` de cada erro de compilação/execução que aparece; mostre o top 5 com `titulo` (de `compo.catalogoDeErros`) e a quantidade.
   - Desafios concluídos, dicas usadas no total e tempo total de prática (somando apenas o tempo com a aba visível).
   - Botão "Apagar meu progresso" com confirmação.
4. **Conquistas** (selos simples, com ícone e descrição) que premiem comportamento: "Primeiro programa" (1ª execução sem erro), "Detetive" (corrigiu um erro de sintaxe e rodou de novo), "Sem muletas" (desafio sem dicas), "Persistente" (acertou depois de 3 falhas), "Explorador" (abriu 10 comandos no painel). Notificação discreta ao conquistar.
5. Escreva testes unitários (Vitest, se já estiver disponível; senão apenas funções puras bem separadas) para o cálculo de XP e a progressão de níveis.

Critérios de aceite: concluir o desafio 1 (xpBase 50) sem dicas e sem falhas anteriores rende 60 XP (50 + 20% de autonomia) mais 5 XP por comando novo usado (por exemplo, `inteiro`, `leia` e `escreva`); o mesmo desafio concluído duas vezes não soma duas vezes; o dashboard sobrevive a recarregar a página.
````

---

## PROMPT 5 — Polimento (opcional)

````text
Etapa 5 do COMPO: polimento. NÃO modifique `src/compo/` e não quebre nenhum comportamento existente.

1. **Responsividade**: teste mentalmente em 360px, 768px e 1280px. Em telas pequenas: abas inferiores fixas (Exercício · Editor · Comando · Console), barra de ações sempre visível, alvos de toque ≥ 44px, sem rolagem horizontal da página.
2. **Acessibilidade**: navegação completa por teclado, foco visível, `aria-label` em botões com ícone, `aria-live="polite"` na saída do console e nos avisos, contraste AA nos dois temas, respeitar `prefers-reduced-motion`, e rótulos reais em todos os campos. O console e o painel de problemas devem ser legíveis por leitor de tela.
3. **Indicação visual de blocos**: no editor, linhas-guia de indentação e, ao pôr o cursor em uma palavra de abertura ou fechamento (`se`/`fimse`, `enquanto`/`fimenquanto`, `para`/`fimpara`, `repita`/`ate`, `escolha`/`fimescolha`, `funcao`/`fimfuncao`, `procedimento`/`fimprocedimento`, `inicio`/`fim`), destaque a palavra correspondente (use um contador de abertura/fechamento sobre `compo.tokenizar`; ignore palavras dentro de textos e comentários, que o tokenizador já separa).
4. **Atalhos** com uma janela de ajuda (tecla `?`): Ctrl+Enter executar, F10 passo, Ctrl+Espaço autocompletar, Ctrl+S "salvo!" (apenas feedback; salva sozinho), Esc fecha painéis.
5. **Estados vazios e de carregamento** agradáveis; mensagens de erro do app (não do motor) em português claro; um "Sobre o COMPO" com a versão do motor (`compo.versao`).
6. **Desempenho**: o editor deve continuar fluido com 500 linhas; use debounce no lint e memoize as decorações de realce.
````

---

## ✱ PROMPTS DE CONSERTO (cole o que se aplicar)

**A IA alterou o motor:**
````text
Você modificou arquivos em src/compo/. Isso é proibido. Restaure src/compo/compo-engine.js, src/compo/compo-engine.d.ts e src/compo/exercicios.json exatamente como estavam no repositório importado (sem nenhuma alteração) e adapte o SEU código para usar a API como está documentada em compo-engine.d.ts.
````

**A IA reimplementou a lógica da linguagem:**
````text
Você escreveu um analisador/interpretador/lista de comandos próprio. Remova isso. Toda a lógica da linguagem vem de `import * as compo from './compo/compo-engine.js'`: compilar, criarExecucao, executarCodigo, tokenizar, sugestoes, entradaNaPosicao, entradaPorId, dicasDoErro e a biblioteca. Refatore o app para usar apenas essas funções.
````

**A execução trava a página:**
````text
A execução do código do aluno está bloqueando a interface. Mova TODA a execução (compilar + criarExecucao + laço de eventos) para um Web Worker de módulo. A thread principal só recebe mensagens (saida, entrada, aviso, fim, erro, erro-compilacao) e envia 'resposta'. O botão Parar deve chamar worker.terminate(). Não use setTimeout para simular concorrência.
````

**O worker não carrega no preview:**
````text
O Web Worker não está sendo carregado. Crie o worker com `new Worker(new URL('./workers/executor.worker.ts', import.meta.url), { type: 'module' })` (ou o equivalente do bundler deste projeto) e confirme que o worker importa o motor com um caminho relativo correto. Mostre no console do navegador qualquer erro de carregamento e corrija a causa em vez de executar na thread principal.
````

**O autocomplete não insere os modelos corretamente:**
````text
Os snippets do autocomplete estão sendo inseridos com texto literal como "${1:...}" e "$0". Use o utilitário `snippet()` do @codemirror/autocomplete com o campo insertText do motor depois de trocar "$0" por "${}", e use `snippetCompletion` para criar cada item da lista.
````

**Textos em inglês apareceram:**
````text
Revise toda a interface e traduza para português do Brasil qualquer texto em inglês (botões, tooltips, mensagens, placeholders, títulos de aba, aria-labels). Mensagens de erro e dicas vindas do motor já estão em português: não as altere.
````

**O destaque de sintaxe não bate com o código (desalinhado):**
````text
O destaque está desalinhado depois de editar o texto. Gere as decorações com RangeSetBuilder a partir dos deslocamentos `inicio`/`fim` dos tokens de `compo.tokenizar(doc.toString()).tokens` (que são deslocamentos no texto inteiro), recalcule a cada mudança do documento, e ordene as decorações por posição antes de adicioná-las.
````
