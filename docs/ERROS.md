# Catálogo de erros do COMPO

> Gerado automaticamente de `engine/src/erros.json` (`npm run docs` na pasta `engine`). Não edite à mão.

Cada erro tem código estável, uma mensagem que diz **o que** aconteceu e uma dica que diz **onde olhar** (nível 2 das pistas progressivas; o nível 1 é a pergunta do professor virtual). `Emitido` indica se algum módulo já produz o erro: os demais estão especificados para a Fase 3.

Os erros **lógico**, **conceitual** e **de estratégia** não aparecem aqui: o compilador não consegue detectá-los sozinho. Eles são identificados pelo professor virtual, comparando a execução com os casos de teste do exercício.

| Tipo | Significado |
|---|---|
| sintaxe | O texto não obedece às regras de escrita da linguagem. |
| semantico | A frase está bem escrita, mas não faz sentido (tipos, declarações, uso indevido). |
| execucao | O programa é válido, mas algo impossível aconteceu enquanto executava. |

## Erros léxicos (lexer)

| Código | Título | Mensagem | Dica | Emitido |
|---|---|---|---|---|
| LEX001 | Símbolo desconhecido | O símbolo `{simbolo}` não faz parte do Português Estruturado. | Confira se não foi um erro de digitação. Operadores válidos: + - * / % ^ = != < > <= >= <- | sim |
| LEX002 | Texto ou caractere sem fechar | O {tipo} que começa aqui não foi fechado antes do fim da linha. | Textos abrem e fecham com aspas duplas ("..."); caracteres, com aspas simples ('a'). Sempre na mesma linha. | sim |
| LEX003 | Caractere inválido | Um caractere guarda exatamente um símbolo, mas aqui há {quantidade}. | Para vários símbolos, use um texto entre aspas duplas: "ab". | sim |
| LEX004 | Sequência de escape desconhecida | A sequência `\{letra}` não existe. | As sequências válidas são \" (aspas), \\ (barra), \n (nova linha) e \t (tabulação). Em caractere, também \'. | sim |
| LEX005 | Comentário de bloco sem fechar | O comentário que começa com `/*` não foi fechado. | Todo `/*` precisa de um `*/`. Sem ele, o resto do programa vira comentário. | sim |
| LEX006 | Operador de outra linguagem | `{encontrado}` é usado em outras linguagens, mas no COMPO o correto é `{correto}`. | {explicacao} | sim |
| LEX007 | Número misturado com letras | `{trecho}` mistura número e letras. | Multiplicação exige `*` (`2 * x`). Nomes não podem começar com dígito. Notação científica (1e5) não existe: escreva 100000. | sim |
| LEX008 | Número grande demais | O número `{trecho}` está fora da faixa que o COMPO consegue representar. | Inteiros vão de -9007199254740991 a 9007199254740991. | sim |
| LEX009 | Nome comprido demais | O nome `{trecho}` tem mais de {limite} caracteres. | Escolha um nome mais curto que ainda diga o que a variável guarda. | sim |
| LEX010 | Ponto e vírgula desnecessário | O ponto e vírgula não é usado no Português Estruturado. | Cada comando termina no fim da linha. Para continuar um comando na linha seguinte, termine a linha com vírgula ou operador. | sim |
| LEX011 | Número começando com ponto | O número `{trecho}` precisa de um dígito antes do ponto. | Escreva `0{trecho}`. | sim |
| LEX012 | Aspas tipográficas | As aspas `{encontrado}` são tipográficas (copiadas de um editor de texto) e não funcionam no código. | Digite aspas retas: " para texto e ' para caractere. | sim |
| LEX013 | Ponto solto | Um ponto solto não faz parte do Português Estruturado. | O ponto só aparece dentro de números decimais (3.14). Comandos não terminam em ponto. | sim |

## Erros sintáticos (parser)

| Código | Título | Mensagem | Dica | Emitido |
|---|---|---|---|---|
| SIN001 | Faltou `entao` | Depois da condição do `se` (linha {linha}) falta a palavra `entao`. | A estrutura é `se condicao entao`. | sim |
| SIN002 | Bloco sem fechar | O `{abre}` da linha {linha} não foi fechado: falta `{fecha}`. | Todo bloco aberto precisa do seu fechamento. Confira a indentação. | sim |
| SIN003 | Fechamento sem abertura | `{fecha}` na linha {linha} não tem um bloco aberto para fechar. | Sobrou um fechamento ou faltou o comando que abre o bloco. | sim |
| SIN004 | Fechamento trocado | Encontrei `{encontrado}`, mas o bloco aberto na linha {linha} se fecha com `{esperado}`. | Cada estrutura tem o seu fechamento: se/fimse, enquanto/fimenquanto, para/fimpara... | sim |
| SIN005 | Comparação encadeada | Não é possível encadear comparações como `a < b < c`. | Escreva cada comparação inteira e ligue-as com `e`: `a < b e b < c`. | sim |
| SIN006 | Faltou uma expressão | Esperava um valor ou cálculo depois de `{depois}`, mas encontrei {encontrado}. | Falta algo à direita? Confira se a linha não terminou cedo demais. | sim |
| SIN007 | `=` usado para guardar valor | Na linha {linha}, `=` compara valores; ele não guarda. | Para guardar um valor em uma variável, use a seta: `x <- 5`. | sim |
| SIN008 | Faltou `faca` | Depois da condição do `{comando}` (linha {linha}) falta a palavra `faca`. | A estrutura é `{modelo}`. | sim |
| SIN009 | Faltou `ate` | O `{comando}` da linha {linha} precisa de `ate`. | `repita` termina com `ate condicao`; `para` usa `de inicio ate fim`. | sim |
| SIN010 | Delimitador sem par | O `{simbolo}` da linha {linha} não foi fechado. | Conte: cada `(` precisa de um `)`, cada `[` de um `]` e cada `{` de um `}`. | sim |
| SIN011 | Comando fora de lugar | O comando da linha {linha} está fora do bloco `inicio ... fim`. | Tudo o que executa fica entre `inicio` e `fim`; só constantes, funções e procedimentos ficam antes. | sim |
| SIN012 | Faltou `inicio` ou `fim` | O programa precisa do bloco principal `inicio ... fim`. | Todo algoritmo começa em `inicio` e termina em `fim`. | sim |
| SIN013 | Dois comandos na mesma linha | Há dois comandos na linha {linha}; cada comando ocupa uma linha. | Quebre a linha entre os comandos. | sim |
| SIN014 | Palavra reservada como nome | `{nome}` é uma palavra reservada e não pode ser usada como nome. | Escolha outro nome para a variável. | sim |
| SIN015 | Faltou vírgula | Entre `{antes}` e `{depois}` falta uma vírgula. | Itens de uma lista (`escreva`, `leia`, argumentos) são separados por vírgula. | sim |
| SIN016 | Subprograma no lugar errado | Funções e procedimentos não podem ficar dentro de outro bloco (linha {linha}). | Defina funções e procedimentos antes de `inicio`, cada um fora dos demais. | sim |
| SIN017 | Comando desconhecido | `{nome}` não é um comando do COMPO.{sugestao} | Confira a grafia. Uma linha começa com um comando (`leia`, `escreva`, `se`...), com um tipo (`inteiro x`) ou com uma atribuição (`x <- valor`). | sim |
| SIN018 | Esperava um comando | Esperava o início de um comando, mas encontrei {encontrado}. | Confira se não sobrou uma palavra de uma estrutura anterior (`entao`, `faca`...) ou se a linha começa corretamente. | sim |
| SIN019 | Sobrou algo no fim do comando | Depois de `{antes}` esperava o fim da linha, mas encontrei `{depois}`. | Cada comando ocupa uma linha. Falta uma vírgula ou um operador (+, -, *, /) entre os valores? | sim |
| SIN020 | `nao` no lugar errado | `nao` não pode ser usado aqui, no meio de uma comparação ou de um cálculo. | Coloque a negação entre parênteses, como em `x = (nao y)`, ou reescreva a condição. | sim |
| SIN021 | Faltou o nome | Depois de `{depois}` esperava um nome, mas encontrei {encontrado}. | Escolha um nome começando por letra, como `idade` ou `total_compras`. | sim |
| SIN022 | `leia` só recebe variáveis | `leia` só recebe variáveis, mas encontrei {encontrado}. | Mostre a pergunta com `escreva` na linha anterior e use `leia` só com o nome da variável. | sim |
| SIN023 | `senao` com algo na mesma linha | `senao` precisa ficar sozinho na linha. | Para decidir de novo no caminho alternativo, abra um novo `se` na linha seguinte, dentro do `senao`, com seu próprio `fimse`. | sim |
| SIN024 | Faltou `caso` | Dentro do `escolha` esperava `caso` ou `outrocaso`, mas encontrei um comando. | Todo comando do `escolha` fica dentro de um `caso valor` ou do `outrocaso`. | sim |
| SIN025 | `caso` recebe valores | Um `caso` recebe um valor fixo, mas encontrei {encontrado}. | Para testar condições como `idade > 18`, use `se`. No `caso`, escreva só o valor: `caso 1`. | sim |
| SIN026 | Cabeçalho do `para` incompleto | No `para` da linha {linha} falta a palavra `{palavra}`. | A estrutura é `para variavel de inicio ate fim faca`. | sim |
| SIN027 | Faltou `(` | Depois do nome `{nome}` falta `(` com os parâmetros. | Mesmo sem parâmetros, escreva `nome()`. | sim |
| SIN028 | Faltou o tipo de retorno | A função precisa dizer o tipo do valor que devolve. | Escreva `funcao inteiro nome(...)`, com o tipo antes do nome. Para não devolver valor, use `procedimento`. | sim |
| SIN029 | Nome sozinho na linha | `{nome}` sozinho na linha não faz nada. | Para chamar um procedimento escreva `{nome}()`, com parênteses. Para guardar um valor, `{nome} <- valor`. | sim |
| SIN030 | Faltou operador | Entre `{antes}` e `{depois}` falta um operador. | Multiplicação sempre usa `*`: escreva `2 * (x + 1)`. | sim |
| SIN031 | Parâmetro sem tipo | Cada parâmetro precisa do tipo antes do nome; encontrei {encontrado}. | Escreva, por exemplo, `inteiro n` ou `ref real total`. | sim |

## Erros semânticos (análise semântica)

| Código | Título | Mensagem | Dica | Emitido |
|---|---|---|---|---|
| SEM001 | Nome não declarado | `{nome}` não foi declarado.{sugestao} | Toda variável precisa ser declarada antes do uso, por exemplo `inteiro {nome}`. Confira também a grafia. | sim |
| SEM002 | Nome já declarado | `{nome}` já foi declarado na linha {linha}. | Cada nome só pode ser declarado uma vez no mesmo escopo. | sim |
| SEM003 | Tipos incompatíveis na operação | Não é possível usar `{operador}` entre {tipoEsq} e {tipoDir}. | Converta um dos lados (`como_texto`, `como_inteiro`, `como_real`) ou separe os itens com vírgula no `escreva`. | sim |
| SEM004 | Atribuição incompatível | A variável `{nome}` guarda {tipoVar}, mas o valor é {tipoValor}. | O valor guardado precisa ter o tipo da variável. Revise a declaração ou converta o valor. | sim |
| SEM005 | Condição que não é lógica | A condição precisa ser verdadeira ou falsa, mas aqui resulta em {tipo}. | Compare explicitamente: em vez de `se n entao`, escreva `se n > 0 entao`. | sim |
| SEM006 | Real para inteiro sem conversão | Um valor real não pode ser guardado em um inteiro automaticamente. | Use `trunca` (descarta os decimais) ou `arredonda` (aproxima). | sim |
| SEM007 | Constante alterada | `{nome}` é uma constante e não pode mudar. | Se o valor precisa mudar, use uma variável. | sim |
| SEM008 | Função sem retorno em algum caminho | A função `{nome}` pode terminar sem devolver valor. | Toda função deve executar `retorne` em todos os caminhos possíveis. | sim |
| SEM009 | Argumentos não combinam com parâmetros | `{nome}` espera {esperado} argumento(s), mas recebeu {recebido}. | Confira a definição: cada argumento corresponde a um parâmetro, na mesma ordem e com o mesmo tipo. | sim |
| SEM010 | Procedimento usado como valor | `{nome}` é um procedimento e não devolve valor. | Chame-o como comando isolado, ou use uma função se precisa de um resultado. | sim |
| SEM011 | `interrompa`/`continue` fora de repetição | `{comando}` só faz sentido dentro de `enquanto`, `para` ou `repita`. | Mova o comando para dentro do laço. | sim |
| SEM012 | Variável de controle alterada | A variável `{nome}` controla o `para` e não pode ser alterada dentro dele. | Quem controla a contagem é o `para`. Use outra variável. | sim |
| SEM013 | Uso incorreto de índices | Uso incorreto de índices: `{nome}` {problema}. | Vetor usa um índice; matriz, dois (linha e coluna). O índice deve ser inteiro. | sim |
| SEM014 | Tamanho de vetor não constante | O tamanho de um vetor ou matriz precisa ser um número ou uma constante. | Declare `constante inteiro N <- 10` e use `inteiro v[N]`. | sim |
| SEM015 | `retorne` fora de subprograma | `retorne` só existe dentro de função ou procedimento. | O bloco principal termina em `fim`. | sim |
| SEM016 | `ref` sem variável | O parâmetro `{nome}` é `ref` e exige uma variável como argumento. | Passe uma variável (ou posição de vetor), não um valor ou cálculo. | sim |
| SEM017 | Subprograma usado como variável | `{nome}` é {tipoSub}, não uma variável. | Para usar {tipoSub}, escreva os parênteses com os argumentos: `{nome}(...)`. | sim |
| SEM018 | Variável usada como função | `{nome}` é uma variável, não uma função. | Parênteses chamam funções. Para pegar uma posição de vetor, use colchetes: `{nome}[i]`. | sim |
| SEM019 | Quantidade de valores da lista | A lista de `{nome}` tem {recebido} valor(es), mas o tamanho declarado é {esperado}. | A quantidade de valores entre `{ }` precisa ser igual ao tamanho declarado. | sim |
| SEM020 | Lista de valores no lugar errado | `{nome}` {problema}. | Listas `{ }` só inicializam vetores e matrizes. Variáveis simples recebem um único valor. | sim |
| SEM021 | `retorne` não combina com o subprograma | {problema} | Função devolve valor (`retorne valor`); procedimento termina com `retorne` sem valor. | sim |
| SEM022 | Tipo do valor de retorno | A função `{nome}` devolve {tipoFuncao}, mas este `retorne` entrega {tipoValor}. | O valor devolvido precisa ter o tipo declarado no cabeçalho da função. | sim |
| SEM023 | `caso` repetido | O valor {valor} já aparece em outro `caso` (linha {linha}). | Cada valor só pode aparecer em um `caso`; senão não dá para saber qual bloco executar. | sim |
| SEM024 | `caso` precisa ser valor fixo | Um `caso` aceita apenas número, texto, caractere ou constante. | Declare uma constante para o valor e use o nome dela no `caso`. | sim |
| SEM025 | Tamanho de vetor inválido | O tamanho de um vetor ou matriz precisa ser maior que zero (aqui é {valor}). | Um vetor com {valor} posições não guarda nada. Use 1 ou mais. | sim |
| SEM026 | Passo zero | O passo do `para` não pode ser zero. | Com passo 0 a contagem nunca avançaria. Use 1, -1 ou outro valor diferente de zero. | sim |
| SEM027 | Tipo de argumento incorreto | O argumento {posicao} de `{nome}` deveria ser {esperado}, mas é {recebido}. | Confira a ordem e o tipo dos argumentos. Para converter, use `como_inteiro`, `como_real`, `como_texto`, `trunca` ou `arredonda`. | sim |
| SEM028 | Forma do argumento incorreta | O argumento {posicao} de `{nome}` deveria ser {esperado}, mas é {recebido}. | Vetores e matrizes são passados inteiros, sem índice (`v`), e só para parâmetros declarados com `[]`. | sim |
| SEM029 | `para` exige inteiros | {onde} do `para` precisa ser inteiro, mas aqui é {tipo}. | A contagem do `para` é feita com números inteiros. Para passos fracionados, use `enquanto`. | sim |
| SEM030 | Texto não pode ser alterado por posição | Não é possível mudar uma letra de `{nome}` pelo índice. | Textos só podem ser lidos por posição (`{nome}[i]`). Monte um novo texto com `+`. | sim |
| SEM031 | Função usada como comando | `{nome}` devolve um valor, e ele seria jogado fora. | Guarde ou mostre o resultado: `x <- {nome}(...)` ou `escreva {nome}(...)`. | sim |
| SEM032 | `escolha` com tipo não permitido | O `escolha` não aceita expressões do tipo {tipo}. | Use `escolha` com inteiro, caractere ou texto. Para real ou lógico, use `se`. | sim |
| SEM033 | Operador unário com tipo inválido | Não é possível usar `{operador}` com {tipo}. | `-` vale para números e `nao` para valores lógicos. | sim |

## Erros de execução (interpretador)

| Código | Título | Mensagem | Dica | Emitido |
|---|---|---|---|---|
| EXE001 | Divisão por zero | Divisão por zero na linha {linha}. | Teste o divisor com `se` antes de dividir. | sim |
| EXE002 | Índice fora dos limites | A posição {indice} não existe em `{nome}`, que tem {tamanho} posições (de 0 a {ultimo}). | As posições começam em 0. A última é `tamanho - 1`. | sim |
| EXE003 | Variável sem valor | A variável `{nome}` foi usada na linha {linha} antes de receber um valor. | Dê um valor com `leia` ou `<-` antes de usá-la. | sim |
| EXE004 | Limite de passos atingido | O programa executou {passos} passos sem terminar e foi interrompido. | Pode haver uma repetição infinita. O que, dentro do laço, faz a condição mudar? | sim |
| EXE005 | Recursão profunda demais | A função `{nome}` chamou a si mesma mais de {limite} vezes. | Toda recursão precisa de um caso de parada que seja alcançado. | sim |
| EXE006 | Conversão inválida | O texto "{texto}" não pode ser convertido em {tipo}. | Só converta textos formados apenas pelo número. | sim |
| EXE007 | Raiz de número negativo | Não existe raiz quadrada real de {valor}. | Teste `se x >= 0 entao` antes de chamar `raiz`. | sim |
| EXE008 | Inteiro fora da faixa | O resultado ultrapassou a faixa dos inteiros (±9007199254740991). | Os valores cresceram demais. Revise o cálculo ou use `real`. | sim |
| EXE009 | Expoente negativo em potência inteira | Uma potência com inteiros não aceita expoente negativo ({base} ^ {expoente}). | Use um real: `2.0 ^ -1`, ou escreva `1 / 2 ^ 1`. | sim |
| EXE010 | Entrada incompatível com a variável | O valor "{digitado}" não serve para a variável `{nome}` ({tipo}). | Digite um valor do tipo pedido. O programa vai pedir de novo. | sim |
| EXE011 | Tempo limite | A execução passou do tempo máximo de {segundos} segundos. | Há muito trabalho a fazer ou uma repetição que não termina. | sim |
| EXE012 | Saída ou memória excedida | O programa passou do limite de {recurso}. | Reduza o que é mostrado ou o tamanho dos vetores. | sim |
| EXE013 | Resultado real inválido | A operação na linha {linha} não resultou em um número real válido (deu infinito ou indefinido). | Confira divisões por valores muito pequenos, potências muito grandes e raízes ou potências de números negativos. | sim |
| EXE014 | Entrada esgotada | O programa pediu um valor para `{nome}`, mas não há mais valores de entrada. | Forneça um valor para cada `leia` que o programa executa. | sim |
| EXE015 | Passo igual a zero | O passo do `para` valeu 0 na linha {linha}; a contagem nunca avançaria. | O passo precisa ser diferente de zero. Confira o valor da variável usada como passo. | sim |
