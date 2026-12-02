# COMPO — Análise semântica

Implementação: `engine/src/semantica.mjs` · Integração: `engine/src/compilador.mjs` · Regras: [LANGUAGE-SPEC.md §5 e §6](LANGUAGE-SPEC.md#5-tipos-e-regras-de-tipagem) · Erros: [ERROS.md](ERROS.md) (`SEM001`–`SEM033`)

## Uso

```js
import { criarCompiladorPadrao } from './engine/src/compilador.mjs';

const { compilar } = criarCompiladorPadrao();
const r = compilar(codigoDoAluno);           // opções: { modo: 'auto'|'programa'|'trecho', maxErros }

r.ok         // true: sintaxe e semântica sem erros -> AST pronta para executar
r.fase       // 'sintaxe' (parou no parser) ou 'semantica'
r.erros      // erros da fase em que parou, ordenados por posição
r.truncado   // houve mais erros que o limite (5)
r.ast        // sempre existe; só é executável se r.ok
r.simbolos   // [{ nome, classe, tipo, linha, escopo }] para editor e painel de variáveis
```

Direto sobre uma AST: `analisarSemantica(ast, { maxErros })`.

## O que ela verifica

Tudo que a gramática deixa passar. Resumo (tabela completa em §6.2 da spec):

| Área | Verificações | Erros |
|---|---|---|
| Declarações | nome existe; nome repetido; sem *shadowing*; constante não muda; tamanho de vetor constante e positivo | SEM001 SEM002 SEM007 SEM014 SEM025 |
| Tipos | operadores (§5.3), atribuição, valor inicial, condições, `escolha`, `para` | SEM003 SEM004 SEM005 SEM006 SEM029 SEM032 SEM033 |
| Vetores/matrizes | quantidade e tipo dos índices; listas `{ }`; texto é só leitura | SEM013 SEM019 SEM020 SEM030 |
| Subprogramas | aridade, tipo e forma dos argumentos; `ref`; função vs procedimento; retorno em todos os caminhos | SEM008–SEM010 SEM015–SEM018 SEM021 SEM022 SEM027 SEM028 SEM031 |
| Fluxo | `interrompa`/`continue` em laço; controle do `para`; passo zero; `caso` repetido/não constante | SEM011 SEM012 SEM023 SEM024 SEM026 |

## Arquitetura

Uma passada recursiva sobre a AST, em quatro etapas:

1. **Constantes globais**, na ordem em que aparecem (uma pode usar as anteriores).
2. **Assinaturas** de todos os subprogramas, antes de qualquer corpo: funções chamam-se em qualquer ordem, inclusive recursivamente.
3. **Corpo de cada subprograma**, com escopo próprio (parâmetros + locais).
4. **Bloco principal**.

Tipos são strings (`inteiro`, `real`, `inteiro[]`, `inteiro[][]`, `vazio`, `erro`). O tipo especial `erro` significa "já reportado": propaga-se em silêncio e evita cascatas (`x <- naodeclarada + 1` gera um único erro).

Tabela de símbolos: `Map` por escopo (local) mais um `Map` global (constantes e subprogramas). Resolução sem diferenciar maiúsculas; um nome local não pode repetir nome global (sem *shadowing*).

### Retorno em todos os caminhos (`SEM008`)

Um bloco "sempre retorna" quando algum comando dele sempre retorna:

- `retorne` — sim;
- `se` — só com `senao`, e ambos os ramos retornam;
- `escolha` — só com `outrocaso`, e todos os ramos retornam;
- `repita` — se o corpo sempre retorna (executa ao menos uma vez);
- `enquanto verdadeiro` sem `interrompa` que o encerre — sim (nunca "cai" no fim);
- `enquanto`/`para` comuns — **não** (podem não executar);
- um `interrompa` antes do `retorne` quebra a garantia.

A análise é conservadora e puramente estrutural: `se x > 0 ... senao se x <= 0` sem `senao` final é recusado, e a dica ensina a garantir o retorno.

## Política de erros

Igual à do parser (ver [PARSER.md](PARSER.md)): **no máximo um erro por linha e cinco por análise**, ordenados por posição. A semântica **não roda** se houver erro de sintaxe.

Decisões registradas (problema → decisão → consequência):

- **Semântica só após sintaxe correta.** *Problema:* uma AST reparada pelo parser tem partes inventadas; analisá-la geraria erros de tipo falsos. *Decisão:* `compilar` para na sintaxe. *Consequência:* o aluno corrige em duas "ondas" (forma, depois sentido), o que combina com o modelo pedagógico; o editor ainda pode usar a AST parcial para destaque.
- **Anotações não enumeráveis.** *Problema:* `visitar`, `paraSexpr` e JSON iteram propriedades enumeráveis; anotar com `tipoResolvido` quebraria testes e serialização. *Decisão:* `Object.defineProperty(..., enumerable: false)`. *Consequência:* a AST sintática e a anotada são idênticas para qualquer ferramenta que não conheça as anotações; o interpretador lê `tipoResolvido`, `simbolo` e `tamanhos` diretamente.
- **Sugestão em nome desconhecido.** `SEM001` usa distância de edição (mesma do lexer) sobre os nomes visíveis (variáveis, constantes, subprogramas; ou subprogramas e embutidas quando é chamada). Nomes com menos de 3 letras não recebem sugestão, para não "corrigir" `a` em `b`.
- **Cada nome não declarado é reportado uma vez** por escopo, mesmo usado várias vezes.
- **Funções embutidas** vivem em uma tabela (`EMBUTIDAS`) com classes de argumento e regra do tipo resultante; um teste confere a tabela com a biblioteca, para as duas não divergirem.

## O que ainda não é verificado aqui

Valores em tempo de execução: divisão por zero, índice fora do vetor, variável sem valor, expoente negativo inteiro, entrada incompatível. Esses são erros `EXE*` do interpretador (ver [INTERPRETADOR.md](INTERPRETADOR.md)). A análise só avalia em tempo de compilação o que for **constante** (tamanhos de vetor, valores de `caso`, passo do `para`).

## Pontos para revisão

- Vetor/matriz declarado sem lista inicial é aceito; seus elementos nascem *sem valor* (`EXE003` ao ler), decisão tomada no interpretador (spec §7.11).
- `escolha` não aceita `real` nem `logico` (`SEM032`).
- Função chamada como comando solto é erro (`SEM031`), mesmo que o aluno só queira o efeito colateral (funções não deveriam ter).
