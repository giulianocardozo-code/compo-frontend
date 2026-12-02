# COMPO — Especificação da linguagem Português Estruturado

Versão 0.3.0 · Fases 2, 3 e 3b (especificação, lexer, parser e análise semântica) · Status: **rascunho para revisão**

Este documento define a linguagem. A *biblioteca de comandos* (`biblioteca/`) define **o que cada comando ensina**; esta especificação define **como o texto é lido (léxico), como as frases se formam (gramática) e o que elas significam (semântica)**. Onde os dois se sobrepõem, a biblioteca é a fonte para palavras reservadas, aliases e precedência, e este documento é a fonte para a gramática. Há testes que mantêm os dois sincronizados (seção 11).

Documentos relacionados: [BIBLIOTECA-COMANDOS.md](../biblioteca/dist/BIBLIOTECA-COMANDOS.md) · [ERROS.md](ERROS.md)

## Sumário

1. [Modos de compilação](#1-modos-de-compilação)
2. [Estrutura léxica](#2-estrutura-léxica)
3. [Gramática (EBNF)](#3-gramática-ebnf)
4. [Precedência e associatividade](#4-precedência-e-associatividade)
5. [Tipos e regras de tipagem](#5-tipos-e-regras-de-tipagem)
6. [Escopo e regras semânticas](#6-escopo-e-regras-semânticas)
7. [Semântica de execução](#7-semântica-de-execução)
8. [Limites de execução](#8-limites-de-execução)
9. [Erros](#9-erros)
10. [Árvore sintática abstrata (AST)](#10-árvore-sintática-abstrata-ast)
11. [Verificações automáticas deste documento](#11-verificações-automáticas)
12. [Decisões de design e pontos para revisão](#12-decisões-de-design-e-pontos-para-revisão)

---

## 1. Modos de compilação

| Modo | Entrada aceita | Uso |
|---|---|---|
| `programa` | Programa completo com bloco `inicio ... fim` | Padrão do editor e dos exercícios |
| `trecho` | Apenas uma sequência de comandos, sem `inicio`/`fim` | Exemplos da documentação, painel "Entenda este comando", testes e exercícios guiados |

O modo `trecho` existe porque as explicações mostram um comando isolado. Em `trecho`, constantes e declarações valem para o trecho todo, e funções e procedimentos podem aparecer soltos (os exemplos da documentação mostram funções isoladas, sem programa em volta).

## 2. Estrutura léxica

### 2.1 Texto-fonte

- Codificação UTF-8. Um BOM inicial é ignorado.
- Fim de linha: `\n`, `\r\n` ou `\r`.
- Espaços em branco (espaço, tabulação, espaços Unicode) separam tokens e são ignorados. **A indentação não tem significado**: serve só à legibilidade.
- Tamanho máximo: ver [limites](#8-limites-de-execução).

### 2.2 Comentários

| Forma | Alcance |
|---|---|
| `// ...` | até o fim da linha |
| `/* ... */` | pode ocupar várias linhas; não aninha |

Um `/*` sem `*/` é o erro `LEX005` e o resto do programa vira comentário.

### 2.3 Quebras de linha e fim de comando

**Um comando termina no fim da linha.** O lexer emite um token `NOVA_LINHA` com estas regras:

1. Linhas em branco e comentários não geram `NOVA_LINHA` (várias quebras seguidas viram uma só, e nenhuma é emitida antes do primeiro token).
2. **Continuação implícita:** a quebra de linha é *ignorada* quando o último token da linha não pode terminar um comando: qualquer **operador** (`+ - * / % ^ = != < > <= >= <- e ou nao div`) ou os delimitadores `(`, `[`, `{` e `,`. O token seguinte recebe `quebraAntes = true`, o que permite ao parser reportar "faltou um valor depois de `<-`" na linha certa.
3. No fim do arquivo, um `NOVA_LINHA` sintético é acrescentado se faltar, de modo que todo comando termina em `NOVA_LINHA`.
4. Não existe ponto e vírgula (`;` é o erro recuperável `LEX010`).

```text
escreva "Soma: ",
        a + b            // continua: a linha anterior termina em vírgula

x <-
   5                     // continua: a linha anterior termina em operador
```

### 2.4 Identificadores

```
identificador = letra | "_" , { letra | digito | "_" } ;
```

- `letra` é qualquer letra Unicode (acentuadas inclusas); `digito` é `0`–`9`.
- Até **64** caracteres (`LEX009`).
- **Não diferenciam maiúsculas de minúsculas**: `Idade` e `idade` são a mesma variável. Acentos *são* significativos em nomes de variáveis (`ação` ≠ `acao`).
- Não podem ser [palavras reservadas](#25-palavras-reservadas) nem nomes de [funções embutidas](#26-funções-embutidas).

### 2.5 Palavras reservadas

Palavras reservadas **ignoram maiúsculas e acentos**: `ENTÃO`, `Entao` e `entao` são o mesmo token, e o lexer entrega sempre a forma canônica. A lista abaixo é gerada a partir da biblioteca (e conferida por teste).

<!-- palavras-reservadas: algoritmo ate caractere caso constante continue de div e enquanto entao escolha escreva escreva_sem_quebra faca falso fim fimenquanto fimescolha fimfuncao fimpara fimprocedimento fimse funcao inicio inteiro interrompa leia logico mod nao ou outrocaso para passo procedimento real ref repita retorne se senao texto verdadeiro -->

| Grupo | Palavras |
|---|---|
| Estrutura | `algoritmo` `inicio` `fim` |
| Entrada e saída | `leia` `escreva` `escreva_sem_quebra` |
| Tipos | `inteiro` `real` `texto` `caractere` `logico` |
| Declaração | `constante` |
| Literais lógicos | `verdadeiro` `falso` |
| Operadores-palavra | `e` `ou` `nao` `div` `mod` |
| Decisão | `se` `entao` `senao` `fimse` `escolha` `caso` `outrocaso` `fimescolha` |
| Repetição | `enquanto` `faca` `fimenquanto` `para` `de` `ate` `passo` `fimpara` `repita` `interrompa` `continue` |
| Modularização | `funcao` `fimfuncao` `procedimento` `fimprocedimento` `retorne` `ref` |

Palavras de recursos ainda não implementados (`escolha`, `interrompa`, `continue`, `ref`...) já são reservadas, para que programas de alunos não quebrem quando o recurso chegar.

> **Atenção para quem escolhe nomes:** `e`, `de`, `ate`, `mod` e `div` são palavras reservadas. Uma variável chamada `e` ou `de` não é permitida.

### 2.6 Funções embutidas

Não são palavras reservadas, mas **não podem ser redeclaradas** como variáveis ou subprogramas: `abs` `aleatorio` `arredonda` `como_inteiro` `como_real` `como_texto` `copia` `maiusculo` `maximo` `minimo` `minusculo` `piso` `posicao` `potencia` `raiz` `tamanho` `teto` `trunca`. O lexer as marca com `embutida: true`.

### 2.7 Literais

| Literal | Forma | Exemplos | Observação |
|---|---|---|---|
| inteiro | `digito+` | `0` `42` | Faixa ±9.007.199.254.740.991 (`LEX008`). O sinal `-` é operador unário. |
| real | `digito+ "." digito+` | `3.14` `0.5` | Sempre com dígito antes **e** depois do ponto. `.5` é `LEX011`; `3.` é `LEX013`. Sem notação científica (`1e5` é `LEX007`). |
| texto | `"` ... `"` | `"Olá"` `""` | Mesma linha. Escapes: `\"` `\\` `\n` `\t`. |
| caractere | `'` ... `'` | `'a'` `'\n'` | Exatamente um símbolo (`LEX003`). Escapes: `\'` `\"` `\\` `\n` `\t`. |
| lógico | `verdadeiro` `falso` | | |

Pontos de atenção:

- Separador decimal **no código** é o ponto. `3,5` são dois literais separados por vírgula. (Na *entrada do usuário* em `leia`, ponto e vírgula são aceitos.)
- Não há separador de milhar: `1.000` é o real `1.0`.
- Aspas tipográficas (“ ” ‘ ’), comuns ao copiar de editores de texto, são aceitas com erro `LEX012` para o aluno corrigir.

### 2.8 Operadores

| Token canônico | Aliases aceitos | Significado |
|---|---|---|
| `+` `-` `*` `/` `^` | | aritméticos |
| `%` | `mod` | resto |
| `div` | | quociente inteiro |
| `=` `!=` `<` `>` `<=` `>=` | `<>` para `!=` | relacionais |
| `e` `ou` `nao` | | lógicos |
| `<-` | `:=` | atribuição (**comando**, não operador de expressão) |

O lexer usa a **maior correspondência**: `<-` é sempre lido como atribuição. Por isso, para comparar com um negativo, deixe um espaço: `a < -1` (e não `a<-1`).

**Operadores de outras linguagens são reconhecidos e recuperados** (o lexer emite o token certo *e* o erro `LEX006`): `==`→`=`, `**`→`^`, `=>`→`>=`, `=<`→`<=`, `&&`→`e`, `||`→`ou`, `!`→`nao`, `≠`→`!=`, `≤`→`<=`, `≥`→`>=`, `←`→`<-`. Assim um único engano gera um único erro, e não uma cascata.

### 2.9 Delimitadores

`(` `)` agrupam e delimitam argumentos · `[` `]` índices e dimensões · `{` `}` listas de valores iniciais · `,` separa itens.

### 2.10 Tokens

| Tipo | `valor` | Observações |
|---|---|---|
| `PALAVRA_CHAVE` | forma canônica | `entradas`: ids da biblioteca que a documentam |
| `IDENTIFICADOR` | nome em minúsculas | `nome` guarda a grafia original; `embutida` |
| `INTEIRO` `REAL` | `number` | |
| `TEXTO` `CARACTERE` | texto sem escapes | `incompleto: true` se não fechou |
| `LOGICO` | `true`/`false` | |
| `OPERADOR` | forma canônica | `recuperado: true` se veio de outra linguagem |
| `DELIMITADOR` | o símbolo | |
| `NOVA_LINHA` `FIM` `COMENTARIO` `ERRO` | | `COMENTARIO` só com `incluirComentarios` |

Todo token traz `linha`, `coluna` (a partir de 1), `inicio`, `fim` e `quebraAntes`.

## 3. Gramática (EBNF)

Notação: `=` define, `,` concatena, `|` alternativa, `{ x }` zero ou mais, `[ x ]` opcional, `( x )` agrupa, `"x"` é palavra-chave ou símbolo (forma canônica, sem distinção de caixa ou acento), `;` termina a regra. Maiúsculas são tokens do lexer: `NL` (NOVA_LINHA), `IDENT`, `INTEIRO`, `REAL`, `TEXTO`, `CARACTERE`.

### 3.1 Programa

```ebnf
arquivo        = programa | trecho ;

programa       = [ cabecalho ] , { constante | subprograma } , principal , FIM ;
cabecalho      = "algoritmo" , TEXTO , NL ;
principal      = "inicio" , NL , bloco , "fim" , NL ;

trecho         = { subprograma | comando } , FIM ;   (* funções e procedimentos soltos são aceitos *)

bloco          = { comando } ;
```

### 3.2 Comandos

Todo comando simples termina em `NL`. Estruturas de controle terminam no seu `fim...`, seguido de `NL`.

```ebnf
comando        = declaracao
               | constante
               | atribuicao
               | leia
               | escreva
               | se
               | escolha
               | enquanto
               | para
               | repita
               | interrompa
               | continue
               | retorne
               | chamada_comando ;

(* --- declarações --- *)
tipo           = "inteiro" | "real" | "texto" | "caractere" | "logico" ;

declaracao     = tipo , declarador , { "," , declarador } , NL ;
declarador     = IDENT , [ dimensoes ] , [ "<-" , inicializador ] ;
dimensoes      = "[" , tamanho , "]" , [ "[" , tamanho , "]" ] ;
tamanho        = expressao ;                         (* deve ser inteiro constante: verificado na semântica (SEM014) *)
inicializador  = expressao | lista_valores ;
lista_valores  = "{" , item_lista , { "," , item_lista } , "}" ;
item_lista     = expressao | lista_valores ;         (* matriz: {{1,2},{3,4}} *)

constante      = "constante" , tipo , IDENT , "<-" , expressao , NL ;

(* --- atribuição e entrada/saída --- *)
acesso         = IDENT , { "[" , expressao , "]" } ;
atribuicao     = acesso , "<-" , expressao , NL ;

leia           = "leia" , acesso , { "," , acesso } , NL ;
escreva        = ( "escreva" | "escreva_sem_quebra" ) , expressao , { "," , expressao } , NL ;

(* --- decisão --- *)
se             = "se" , expressao , "entao" , NL ,
                 bloco ,
                 [ "senao" , NL , bloco ] ,
                 "fimse" , NL ;

escolha        = "escolha" , expressao , NL ,
                 { "caso" , valor_caso , { "," , valor_caso } , NL , bloco } ,
                 [ "outrocaso" , NL , bloco ] ,
                 "fimescolha" , NL ;
valor_caso     = [ "-" ] , INTEIRO | TEXTO | CARACTERE | "verdadeiro" | "falso" | IDENT ;

(* --- repetição --- *)
enquanto       = "enquanto" , expressao , "faca" , NL , bloco , "fimenquanto" , NL ;

para           = "para" , IDENT , "de" , expressao , "ate" , expressao ,
                 [ "passo" , expressao ] , "faca" , NL , bloco , "fimpara" , NL ;

repita         = "repita" , NL , bloco , "ate" , expressao , NL ;

interrompa     = "interrompa" , NL ;
continue       = "continue" , NL ;

(* --- modularização --- *)
subprograma    = funcao | procedimento ;

funcao         = "funcao" , tipo , IDENT , "(" , [ parametros ] , ")" , NL ,
                 bloco , "fimfuncao" , NL ;
procedimento   = "procedimento" , IDENT , "(" , [ parametros ] , ")" , NL ,
                 bloco , "fimprocedimento" , NL ;
parametros     = parametro , { "," , parametro } ;
parametro      = [ "ref" ] , tipo , IDENT , { "[" , "]" } ;   (* até duas vezes: vetor [] ou matriz [][] *)

retorne        = "retorne" , [ expressao ] , NL ;
chamada_comando = chamada , NL ;
chamada        = IDENT , "(" , [ expressao , { "," , expressao } ] , ")" ;
```

> A estrutura `se` **não tem** forma `senao se`: decisões em vários níveis aninham um novo `se` (com seu próprio `fimse`) dentro do `senao`. É uma escolha didática: cada `se` tem exatamente um `fimse`, o que torna a correspondência dos blocos visível.

### 3.3 Expressões

A hierarquia abaixo codifica a [tabela de precedência](#4-precedência-e-associatividade): quanto mais abaixo, maior a prioridade.

```ebnf
expressao      = expr_ou ;

expr_ou        = expr_e , { "ou" , expr_e } ;
expr_e         = expr_nao , { "e" , expr_nao } ;
expr_nao       = "nao" , expr_nao | relacional ;
relacional     = aditiva , [ op_relacional , aditiva ] ;          (* NÃO associativo *)
op_relacional  = "=" | "!=" | "<" | ">" | "<=" | ">=" ;
aditiva        = multiplicativa , { ( "+" | "-" ) , multiplicativa } ;
multiplicativa = unaria , { ( "*" | "/" | "div" | "%" ) , unaria } ;
unaria         = "-" , unaria | potencia ;
potencia       = primario , [ "^" , unaria ] ;                    (* associa à direita *)

primario       = INTEIRO | REAL | TEXTO | CARACTERE
               | "verdadeiro" | "falso"
               | chamada
               | acesso
               | "(" , expressao , ")" ;
```

Consequências que o parser deve respeitar (e que geram mensagens específicas):

| Código escrito | Leitura | Observação |
|---|---|---|
| `-2 ^ 2` | `-(2 ^ 2)` = -4 | como na matemática |
| `2 ^ 3 ^ 2` | `2 ^ (3 ^ 2)` | associa à direita |
| `2 ^ -1` | permitido | o expoente aceita sinal |
| `nao a > b` | `nao (a > b)` | `nao` vale para a comparação inteira |
| `a < b < c` | **erro** `SIN005` | escreva `a < b e b < c` |
| `x = nao y` | **erro** | operando de comparação não pode começar com `nao`; use parênteses |
| `a ou b e c` | `a ou (b e c)` | `e` tem prioridade sobre `ou` |

## 4. Precedência e associatividade

Da maior para a menor prioridade (idêntica à de `meta.json`, conferida por teste de consistência):

| Ordem | Operadores | Associatividade |
|---|---|---|
| 1 | `( )` `[ ]` chamada de função | esquerda → direita |
| 2 | `^` | direita → esquerda |
| 3 | `-` (sinal) | direita → esquerda |
| 4 | `*` `/` `div` `%` `mod` | esquerda → direita |
| 5 | `+` `-` | esquerda → direita |
| 6 | `=` `!=` `<` `>` `<=` `>=` | não associativos |
| 7 | `nao` | direita → esquerda |
| 8 | `e` | esquerda → direita |
| 9 | `ou` | esquerda → direita |

## 5. Tipos e regras de tipagem

A linguagem é **estaticamente tipada** e **fortemente tipada**: cada expressão tem um tipo conhecido antes da execução, e conversões que perdem informação nunca acontecem sozinhas.

### 5.1 Tipos

| Tipo | Valores | Observações |
|---|---|---|
| `inteiro` | inteiros de −(2⁵³−1) a 2⁵³−1 | ultrapassar a faixa é erro de execução `EXE008` |
| `real` | números de ponto flutuante de 64 bits | precisão de ~15 dígitos |
| `texto` | sequência de símbolos (pontos de código Unicode) | indexável de 0 |
| `caractere` | exatamente um símbolo | |
| `logico` | `verdadeiro`, `falso` | |
| vetor / matriz de T | T com 1 ou 2 índices | não são tipos "primeira classe": só existem como variáveis e parâmetros |

### 5.2 Conversões implícitas (as únicas permitidas)

- `inteiro` → `real`
- `caractere` → `texto`

Qualquer outra conversão é explícita (`trunca`, `arredonda`, `como_inteiro`, `como_real`, `como_texto`). Em especial, **nunca** há conversão de número para texto, de texto para número, ou de qualquer valor para lógico.

### 5.3 Operadores

Notação: `N` = `inteiro` ou `real`; `I` = `inteiro`; `S` = `texto` ou `caractere`.

| Operador | Operandos | Resultado |
|---|---|---|
| `+` | I, I | `inteiro` |
| `+` | N, N (algum `real`) | `real` |
| `+` | S, S | `texto` (concatenação) |
| `-` `*` | I, I → `inteiro`; N, N (algum `real`) → `real` | |
| `/` | N, N | **`real`** sempre |
| `div` `%` (`mod`) | I, I | `inteiro` |
| `^` | I, I | `inteiro` (expoente negativo: erro `EXE009`) |
| `^` | N, N (algum `real`) | `real` |
| `-` (unário) | N | mesmo tipo |
| `=` `!=` | N, N · S, S · logico, logico | `logico` |
| `<` `>` `<=` `>=` | N, N · S, S | `logico` |
| `e` `ou` `nao` | logico | `logico` |
| `texto[i]` | texto, I | `caractere` (somente leitura) |

Comparações entre textos usam a **ordem dos pontos de código Unicode**, que diferencia maiúsculas (`"Z" < "a"`). Para ignorar caixa, use `minusculo`/`maiusculo`.

### 5.4 Compatibilidade de atribuição

`destino <- valor` é aceita quando o tipo do valor é igual ao do destino ou conversível implicitamente (5.2). Caso contrário: `SEM004` (ou `SEM006` quando é `real` → `inteiro`).

### 5.5 Funções embutidas

| Função | Argumentos | Resultado |
|---|---|---|
| `abs(N)` | N | mesmo tipo do argumento |
| `raiz(N)` | N | `real` |
| `potencia(b, e)` | N, N | mesma regra de `^` |
| `arredonda(N)` | N | `inteiro` |
| `arredonda(N, casas)` | N, I | `real` |
| `trunca(N)` `piso(N)` `teto(N)` | N | `inteiro` |
| `maximo(a, b)` `minimo(a, b)` | N, N | `inteiro` se ambos `inteiro`; senão `real` |
| `aleatorio(min, max)` | I, I | `inteiro` (limites incluídos) |
| `tamanho(x)` | texto, vetor ou matriz | `inteiro` |
| `maiusculo(S)` `minusculo(S)` | S | `texto` |
| `posicao(texto, trecho)` | S, S | `inteiro` (−1 se não achar) |
| `copia(texto, inicio, qtd)` | S, I, I | `texto` |
| `como_inteiro(v)` | texto, N | `inteiro` |
| `como_real(v)` | texto, N | `real` |
| `como_texto(v)` | N, S, logico | `texto` |

## 6. Escopo e regras semânticas

### 6.1 Escopos

- **Global:** apenas constantes e subprogramas declarados antes de `inicio`. Não há variáveis globais.
- **Local:** cada `inicio...fim` (ou corpo de função/procedimento) é um escopo; uma variável existe da linha da declaração até o fim do escopo. Parâmetros pertencem ao escopo do subprograma.
- Blocos de `se`, `enquanto`, `para` etc. **não** criam escopo novo (decisão didática: o aluno vê todas as variáveis de um algoritmo no mesmo lugar). Uma variável declarada dentro de um `se` continua existindo depois dele, mas pode estar *sem valor* (erro `EXE003` ao ler).
- Nomes são resolvidos sem diferenciar maiúsculas de minúsculas. Redeclarar um nome é `SEM002`, e isso inclui declarar uma variável local com o nome de uma constante global: não existe "ocultar" (*shadowing*), o que evita confusão em iniciantes.

### 6.2 Regras estáticas (verificadas antes de executar)

| # | Regra | Erro |
|---|---|---|
| 1 | Todo nome usado foi declarado antes (e não é reservado) | `SEM001` `SIN014` |
| 2 | Nenhum nome é declarado duas vezes no escopo (inclui constantes e subprogramas globais) | `SEM002` |
| 3 | Os tipos de cada operação seguem a seção 5.3 | `SEM003` `SEM033` |
| 4 | Atribuição, valor inicial e constante respeitam o tipo do destino | `SEM004` `SEM006` |
| 5 | Condições de `se`, `enquanto` e `repita` são `logico` | `SEM005` |
| 6 | Constantes não são alteradas nem lidas com `leia`; posição de texto não é alterada | `SEM007` `SEM030` |
| 7 | Tamanhos de vetor/matriz são inteiros constantes (literal, constante ou conta entre constantes) e maiores que zero | `SEM014` `SEM025` |
| 8 | Índices são `inteiro`; a quantidade de índices bate com as dimensões; vetor/matriz sem índice só como argumento | `SEM013` |
| 9 | `interrompa`/`continue` só dentro de repetições | `SEM011` |
| 10 | `retorne` só dentro de subprogramas; função devolve valor do tipo declarado em **todos** os caminhos; procedimento não devolve valor | `SEM015` `SEM021` `SEM022` `SEM008` |
| 11 | Chamadas têm a mesma quantidade, tipos e forma (escalar/vetor/matriz) de argumentos dos parâmetros; vale também para funções embutidas | `SEM009` `SEM027` `SEM028` |
| 12 | Procedimentos só são chamados como comando; funções são usadas em expressões, nunca como comando solto | `SEM010` `SEM031` |
| 13 | Argumento de parâmetro `ref` é uma variável (ou posição de vetor/matriz) do tipo exato do parâmetro | `SEM016` `SEM027` |
| 14 | A variável de controle do `para` é `inteiro`, declarada, e não é alterada no corpo; limites e passo são `inteiro`; passo ≠ 0 | `SEM012` `SEM029` `SEM026` |
| 15 | `escolha` aceita inteiro, texto ou caractere; valores de `caso` são literais/constantes do tipo da expressão, sem repetição | `SEM032` `SEM024` `SEM003` `SEM023` |
| 16 | Listas `{...}` só inicializam vetores/matrizes e têm a quantidade e a forma declaradas | `SEM019` `SEM020` |
| 17 | Nome de subprograma não é usado como variável, nem variável como função | `SEM017` `SEM018` |

A análise semântica só roda se não houver erros de sintaxe (ver [SEMANTICA.md](SEMANTICA.md)).

### 6.3 Subprogramas

- Funções e procedimentos ficam **antes** de `inicio` e podem se chamar entre si em qualquer ordem, inclusive recursivamente.
- Funções devolvem apenas tipos escalares (`inteiro`, `real`, `texto`, `caractere`, `logico`), nunca vetores.
- **Passagem de parâmetros:** escalares por **valor** (cópia). Vetores, matrizes e parâmetros marcados `ref` por **referência**. Parâmetro vetor se escreve `inteiro v[]`; matriz, `inteiro m[][]`. O tamanho vem de `tamanho(v)`.
- Um procedimento termina no `fimprocedimento` ou em `retorne` sem valor.

## 7. Semântica de execução

1. **Ordem de avaliação:** da esquerda para a direita. Argumentos de uma chamada são avaliados antes da chamada.
2. **Curto-circuito:** `e` não avalia o lado direito se o esquerdo é falso; `ou` não avalia o direito se o esquerdo é verdadeiro. Permite `i < tamanho(v) e v[i] > 0`.
3. **Declaração sem valor inicial:** a variável existe "sem valor"; ler antes de atribuir é `EXE003`.
4. **`para v de a ate b passo p`:** `a`, `b` e `p` são avaliados **uma vez**, antes do primeiro passo. Com `p > 0` repete enquanto `v <= b`; com `p < 0`, enquanto `v >= b`; `p = 0` é erro de execução. Se a condição inicial já é falsa, o corpo não executa. Ao terminar, `v` mantém o primeiro valor que falhou no teste.
5. **`enquanto`** testa antes de cada volta; **`repita ... ate c`** executa o corpo e depois testa, repetindo **enquanto `c` for falsa**.
6. **`escolha`:** compara o valor com cada `caso` em ordem, executa só o bloco do primeiro que combina (sem "queda" para o seguinte) ou o `outrocaso`.
7. **Divisão:** `/` com divisor 0 é `EXE001`, também para reais. `div` e `%` com divisor 0 também. O resto `%` tem o sinal do dividendo (`-7 % 2` vale −1); `div` trunca para zero (`-7 div 2` vale −3).
8. **Entrada (`leia`):** cada variável lida consome uma linha de entrada (`leia a, b` pede dois valores, um por vez). Conversão pelo tipo do destino: `inteiro` (só dígitos e sinal), `real` (ponto ou vírgula decimal), `texto` (a linha inteira), `caractere` (primeiro símbolo), `logico` (`verdadeiro`/`falso`). Valor inválido gera `EXE010` e o console pede de novo, sem encerrar o programa.
9. **Saída (`escreva`):** itens são exibidos em sequência, sem espaços automáticos. Formatação:
   - `inteiro`: dígitos, com `-` se negativo.
   - `real`: até 12 dígitos significativos, sem zeros à direita, **sempre com parte decimal** (`2` vira `2.0`; `7.5` fica `7.5`; `0.1 + 0.2` aparece como `0.3`), sem notação científica.
   - `logico`: `verdadeiro` / `falso`.
   - `texto`/`caractere`: como são.
   `escreva` passa para a linha seguinte ao final; `escreva_sem_quebra` não.
10. **`aleatorio`:** em execuções de correção automática usa semente fixa, para que a saída seja reproduzível. Se `min > max`, os limites são trocados.
11. **Vetores e matrizes** nascem com todos os elementos *sem valor*, como as variáveis simples: ler um elemento antes de atribuir é `EXE003` (`v[2]`). Quando há lista inicial `{...}`, os elementos recebem seus valores.
12. **Resultados reais inválidos** (infinito ou indefinido, como `10.0 ^ 400` ou `(-8.0) ^ 0.5`) são `EXE013`. Entrada ausente (`leia` sem valor disponível) é `EXE014`; passo `0` em tempo de execução é `EXE015`.
13. **Textos** são indexados e medidos por símbolo Unicode (um emoji conta como 1), e `copia` com início fora de `0..tamanho` é `EXE002`; quantidade negativa dá texto vazio.

## 8. Limites de execução

Valores **padrão**, configuráveis por exercício. Servem para proteger o sistema e para dar feedback didático: ao estourar qualquer limite o programa é interrompido com uma mensagem que explica o que provavelmente aconteceu.

| Limite | Padrão | Erro |
|---|---|---|
| Tamanho do código | 20.000 caracteres | — (recusado antes de compilar) |
| Identificador | 64 caracteres | `LEX009` |
| Passos de execução (comandos executados) | 5.000.000 | `EXE004` |
| Tempo de relógio | 5 segundos | `EXE011` |
| Profundidade de recursão | 400 chamadas | `EXE005` |
| Elementos de vetor / células de matriz | 100.000 / 1.000.000 | `EXE012` |
| Linhas de saída | 10.000 | `EXE012` |
| Caracteres de saída | 1.000.000 | `EXE012` |
| Tamanho de um texto | 1.000.000 caracteres | `EXE012` |
| Linhas de entrada consumidas | 1.000 | `EXE012` |

## 9. Erros

Toda mensagem de erro vem do catálogo `engine/src/erros.json` e está documentada em [ERROS.md](ERROS.md). Cada erro tem:

- **código estável** (`LEX006`, `SEM001`...), usado por testes, estatísticas do aluno e pistas progressivas;
- **tipo** (`sintaxe`, `semantico`, `execucao`);
- **mensagem** (o que aconteceu) e **dica** (onde olhar), sempre em linguagem de aluno;
- **posição** (`linha`, `coluna`, `inicio`, `fim`) para o editor sublinhar o trecho exato.

Os erros **lógico**, **conceitual** e **de estratégia** não são detectáveis pelo compilador; são tratados pelo professor virtual a partir dos casos de teste dos exercícios. O catálogo de cada comando (`errosComuns` na biblioteca) já os classifica, para alimentar as pistas.

O compilador **acumula erros** em vez de parar no primeiro (o lexer já faz isso), mas o parser reporta no máximo **5 erros de sintaxe por análise e no máximo um por linha**, para não sobrecarregar o aluno (o resultado indica `truncado` quando houve mais). Um engano deve gerar um erro, não uma cascata: ver [PARSER.md](PARSER.md).

## 10. Árvore sintática abstrata (AST)

Todo nó tem `tipo` e `pos` (`{ linha, coluna, inicio, fim }`; `inicio` e `fim` são índices no texto-fonte). Nomes em português, coerentes com a gramática. Identificadores guardam `nome` (minúsculo, usado na resolução) e `escrito` (grafia do aluno, usada nas mensagens). Utilitários em `engine/src/ast.mjs` (`visitar`, `coletar`, `paraSexpr`).

| Nó | Campos |
|---|---|
| `Programa` | `modo` (`programa`/`trecho`), `cabecalho?`, `constantes[]` (globais, só no modo programa), `subprogramas[]`, `principal: Bloco` |
| `Bloco` | `comandos[]` |
| `DeclaracaoVariavel` | `tipoDado`, `declaradores: Declarador[]` |
| `Declarador` | `nome`, `escrito`, `dimensoes[]` (expressões), `inicial?` |
| `Constante` | `tipoDado`, `nome`, `valor` |
| `Atribuicao` | `alvo: Acesso`, `valor` |
| `Leia` | `alvos: Acesso[]` |
| `Escreva` | `itens[]`, `quebra: boolean` |
| `Se` | `condicao`, `entao: Bloco`, `senao?: Bloco` |
| `Escolha` | `expressao`, `casos: Caso[]`, `outro?: Bloco` |
| `Caso` | `valores[]` (`Literal` ou `Identificador`), `corpo: Bloco` |
| `Enquanto` | `condicao`, `corpo` |
| `Para` | `variavel`, `inicio`, `fim`, `passo?`, `corpo` |
| `Repita` | `corpo`, `condicao` |
| `Interrompa` · `Continue` | — |
| `Retorne` | `valor?` |
| `Funcao` | `nome`, `tipoRetorno`, `parametros[]`, `corpo` |
| `Procedimento` | `nome`, `parametros[]`, `corpo` |
| `Parametro` | `nome`, `tipoDado`, `ref: boolean`, `dimensoes: 0 \| 1 \| 2` |
| `ChamadaComando` | `chamada: Chamada` |
| `Chamada` | `nome`, `argumentos[]` |
| `Binaria` | `operador`, `esquerda`, `direita` |
| `Unaria` | `operador` (`-` ou `nao`), `operando` |
| `Literal` | `tipoDado`, `valor` |
| `Identificador` | `nome` |
| `Indice` | `base`, `indice` (cadeia: `m[i][j]` = `Indice(Indice(m, i), j)`) |
| `ListaValores` | `itens[]` |
| `Erro` | marcador de uma expressão que não pôde ser analisada (só existe quando há erros) |

Após a análise semântica, cada expressão recebe `tipoResolvido` (string: `inteiro`, `real`, `texto`, `caractere`, `logico`, `inteiro[]`, `inteiro[][]`, `vazio`), cada `Identificador` e `Chamada` de subprograma recebe `simbolo` (a declaração) e cada `Declarador` recebe `tamanhos` (dimensões já calculadas). São propriedades **não enumeráveis**: não aparecem em `JSON.stringify`, `visitar` nem `paraSexpr`.

## 11. Verificações automáticas

Estes testes (`npm test` em `engine/`) mantêm o documento honesto:

- a lista de palavras reservadas da seção 2.5 é idêntica à da biblioteca;
- todos os símbolos de operadores e delimitadores da biblioteca são reconhecidos pelo lexer, e vice-versa;
- **todos os exemplos do catálogo** (69 entradas, incluindo os extras) são tokenizados **sem nenhum erro**;
- todo código de erro emitido pelo lexer existe no catálogo, e todos os erros léxicos têm um teste que os provoca;
- a tabela de precedência da seção 4 coincide com a de `meta.json`.

E, a partir da Fase 3, o **parser** (`engine/src/parser.mjs`) implementa a gramática da seção 3 e os testes verificam que:

- **todos os exemplos do catálogo** (incluindo os extras) são aceitos, sem erro, e produzem na AST o tipo de nó que a entrada documenta;
- a tabela de precedência e a associatividade das expressões se comportam como a seção 4 (28 casos);
- cada um dos erros de sintaxe do catálogo (`SIN001`–`SIN031`) é provocado por pelo menos um caso de teste, e os enganos mais comuns geram **exatamente um** erro;
- o parser nunca lança exceção nem trava, mesmo com 4.000 entradas aleatórias.

Por fim, a **análise semântica** (`engine/src/semantica.mjs`) implementa a seção 6 e os testes verificam que:

- **todos os exemplos do catálogo** passam sem erro semântico;
- o tipo de cada operador e de cada função embutida segue as seções 5.3 e 5.5 (45 expressões) e a tabela de embutidas coincide com a biblioteca;
- cada um dos erros `SEM001`–`SEM033` tem um provocador que gera **exatamente** esse erro, sem cascata, e os provocadores cobrem o catálogo inteiro;
- a análise nunca lança exceção (2.500 programas aleatórios e uma AST parcial) e suas anotações não alteram a AST.

Por fim, o **interpretador** (`engine/src/interpretador.mjs`) implementa as seções 7 e 8 e os testes verificam que:

- os exemplos do enunciado e **todos os exemplos do catálogo** executam (com entradas de teste);
- operadores, formatação de reais, comparação de textos, curto-circuito, `para`, `repita`, `escolha`, vetores, matrizes, parâmetros por valor/`ref` e recursão seguem a seção 7;
- cada erro `EXE001`–`EXE015` é provocado, e todos os limites da seção 8 interrompem o programa com erro didático (laço infinito, tempo, recursão, memória, saída, entrada);
- o tempo que o aluno gasta digitando não conta para o limite de tempo;
- 1.500 programas aleatórios válidos terminam sem lançar exceção.

## 12. Decisões de design e pontos para revisão

Decisões tomadas para fechar lacunas. As marcadas com ⚠ merecem sua confirmação.

| # | Decisão | Motivo |
|---|---|---|
| 1 | ⚠ **`^` com dois inteiros resulta em inteiro; expoente negativo é erro de execução** (`EXE009`) | Mantém a tipagem estática. A alternativa (resultado dependente do valor) impediria saber o tipo antes de executar. A biblioteca foi ajustada para refletir isso. |
| 2 | ⚠ **Formato de reais na saída:** 12 dígitos significativos, sempre com parte decimal (`0.1+0.2` → `0.3`) | Evita mostrar `0.30000000000000004` a iniciantes. O ensino da imprecisão fica com a comparação (`0.1 + 0.2 = 0.3` é falso), documentada no catálogo. |
| 3 | ⚠ **Parâmetros vetor/matriz:** `inteiro v[]` e `inteiro m[][]` | A biblioteca não definia a sintaxe. Segue C/Pascal e deixa claro que é um vetor. |
| 4 | ⚠ **Dois modos**: `programa` e `trecho` | O texto do projeto mostra exemplos sem `inicio`/`fim`; programas completos os exigem. |
| 5 | `se` sem `senao se`: aninha-se outro `se` | Um `fimse` por `se`; correspondência de blocos explícita. |
| 6 | Blocos de controle não criam escopo | Um só lugar para ver todas as variáveis. |
| 7 | Curto-circuito em `e`/`ou` | Necessário para testes de limite seguros; alinhado a C e Pascal moderno. |
| 8 | Newline como terminador, sem `;` | Menos ruído para iniciantes. Continuação implícita após operadores e vírgulas. |
| 9 | Recuperação de erros comuns de outras linguagens no lexer | Um engano gera um erro, não uma cascata; a mensagem ensina a forma correta. |
| 10 | Índices começam em 0 | Alinhado a C e à maioria das linguagens que o aluno verá depois. |
| 11 | Funções devolvem só escalares | Simplifica a semântica de memória neste estágio. |
| 12 | Sem variáveis globais alteráveis | Reforça parâmetros e retorno como forma de comunicação. |
| 13 | O `trecho` aceita funções e procedimentos soltos | Os exemplos do catálogo mostram funções isoladas; descoberto ao validar a gramática contra eles. |
| 14 | Um erro por engano: no máximo 1 por linha e 5 por análise; o que falta é "fingido" para o parser seguir | Cascatas de erros assustam iniciantes e escondem a causa real. Ver PARSER.md. |
| 15 | Fechamento errado (`para ... fimse`) é tratado como erro de digitação do fechamento do bloco mais interno (`SIN004`) | É o engano mais provável em iniciantes; a mensagem ensina o par correto. |
| 16 | A semântica só roda sem erros de sintaxe | Uma AST parcial geraria erros de tipo falsos que somem sozinhos quando o aluno corrige a sintaxe. |
| 17 | `vetor`/`matriz` sem lista inicial é permitido; sem índice só vale como argumento | Preenchimento padrão é decisão do interpretador (próxima fase). |
| 18 | Tamanhos de vetor aceitam contas entre constantes (`N * 2`) | Evita números mágicos sem abrir a porta para tamanhos dependentes de entrada. |
| 19 | `escolha` só aceita inteiro, texto e caractere (`SEM032`) | Igualdade exata em `real` é armadilha (`0.1 + 0.2`); lógico só tem dois valores e pede `se`. |
| 20 | Função usada como comando solto é erro (`SEM031`) | Descartar o resultado quase sempre é esquecimento do aluno. |
| 21 | ⚠ **Recursão máxima padrão de 400 chamadas** (era 1.000 na versão anterior desta spec) | O interpretador usa geradores (para pausar em `leia` e no passo a passo), e cada chamada consome pilha nativa: ~590 chamadas é o máximo medido no pior caso. 400 deixa margem para navegadores. Alternativa futura: máquina de pilha explícita (sem limite nativo). Ver INTERPRETADOR.md. |
| 22 | ⚠ **Elementos de vetor/matriz nascem sem valor** (`EXE003` ao ler) | Coerente com variáveis simples e pedagogicamente mais honesto: o erro "esqueci de inicializar o contador" aparece em vez de ser escondido por zeros. |
| 23 | Tempo de espera por `leia` não conta no limite de tempo | O aluno pode demorar para digitar sem ser punido. |
| 24 | Entrada inválida não encerra o programa (`EXE010` é aviso) e o pedido se repete | Spec §7.8; o limite de 1.000 linhas de entrada evita repetição infinita. |
