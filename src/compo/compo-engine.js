var Be='{\n  "versao": "0.1.0",\n  "descricao": "Cat\xE1logo de mensagens de erro do COMPO. Cada erro tem c\xF3digo est\xE1vel, tipo, mensagem e dica. \'implementado: false\' indica erro especificado para a engine (Fase 3), ainda n\xE3o emitido por nenhum m\xF3dulo. Placeholders {nome} s\xE3o trocados pelos par\xE2metros do erro. A dica \xE9 o N\xCDVEL 2 das pistas progressivas (o n\xEDvel 1 \xE9 a pergunta feita pelo professor virtual).",\n  "tipos": {\n    "sintaxe": "O texto n\xE3o obedece \xE0s regras de escrita da linguagem.",\n    "semantico": "A frase est\xE1 bem escrita, mas n\xE3o faz sentido (tipos, declara\xE7\xF5es, uso indevido).",\n    "execucao": "O programa \xE9 v\xE1lido, mas algo imposs\xEDvel aconteceu enquanto executava."\n  },\n  "erros": [\n    { "codigo": "EXE001", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Divis\xE3o por zero", "mensagem": "Divis\xE3o por zero na linha {linha}.", "dica": "Teste o divisor com `se` antes de dividir." },\n    { "codigo": "EXE002", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "\xCDndice fora dos limites", "mensagem": "A posi\xE7\xE3o {indice} n\xE3o existe em `{nome}`, que tem {tamanho} posi\xE7\xF5es (de 0 a {ultimo}).", "dica": "As posi\xE7\xF5es come\xE7am em 0. A \xFAltima \xE9 `tamanho - 1`." },\n    { "codigo": "EXE003", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Vari\xE1vel sem valor", "mensagem": "A vari\xE1vel `{nome}` foi usada na linha {linha} antes de receber um valor.", "dica": "D\xEA um valor com `leia` ou `<-` antes de us\xE1-la." },\n    { "codigo": "EXE004", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Limite de passos atingido", "mensagem": "O programa executou {passos} passos sem terminar e foi interrompido.", "dica": "Pode haver uma repeti\xE7\xE3o infinita. O que, dentro do la\xE7o, faz a condi\xE7\xE3o mudar?" },\n    { "codigo": "EXE005", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Recurs\xE3o profunda demais", "mensagem": "A fun\xE7\xE3o `{nome}` chamou a si mesma mais de {limite} vezes.", "dica": "Toda recurs\xE3o precisa de um caso de parada que seja alcan\xE7ado." },\n    { "codigo": "EXE006", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Convers\xE3o inv\xE1lida", "mensagem": "O texto \\"{texto}\\" n\xE3o pode ser convertido em {tipo}.", "dica": "S\xF3 converta textos formados apenas pelo n\xFAmero." },\n    { "codigo": "EXE007", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Raiz de n\xFAmero negativo", "mensagem": "N\xE3o existe raiz quadrada real de {valor}.", "dica": "Teste `se x >= 0 entao` antes de chamar `raiz`." },\n    { "codigo": "EXE008", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Inteiro fora da faixa", "mensagem": "O resultado ultrapassou a faixa dos inteiros (\xB19007199254740991).", "dica": "Os valores cresceram demais. Revise o c\xE1lculo ou use `real`." },\n    { "codigo": "EXE009", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Expoente negativo em pot\xEAncia inteira", "mensagem": "Uma pot\xEAncia com inteiros n\xE3o aceita expoente negativo ({base} ^ {expoente}).", "dica": "Use um real: `2.0 ^ -1`, ou escreva `1 / 2 ^ 1`." },\n    { "codigo": "EXE010", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Entrada incompat\xEDvel com a vari\xE1vel", "mensagem": "O valor \\"{digitado}\\" n\xE3o serve para a vari\xE1vel `{nome}` ({tipo}).", "dica": "Digite um valor do tipo pedido. O programa vai pedir de novo." },\n    { "codigo": "EXE011", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Tempo limite", "mensagem": "A execu\xE7\xE3o passou do tempo m\xE1ximo de {segundos} segundos.", "dica": "H\xE1 muito trabalho a fazer ou uma repeti\xE7\xE3o que n\xE3o termina." },\n    { "codigo": "EXE012", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Sa\xEDda ou mem\xF3ria excedida", "mensagem": "O programa passou do limite de {recurso}.", "dica": "Reduza o que \xE9 mostrado ou o tamanho dos vetores." },\n    { "codigo": "EXE013", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Resultado real inv\xE1lido", "mensagem": "A opera\xE7\xE3o na linha {linha} n\xE3o resultou em um n\xFAmero real v\xE1lido (deu infinito ou indefinido).", "dica": "Confira divis\xF5es por valores muito pequenos, pot\xEAncias muito grandes e ra\xEDzes ou pot\xEAncias de n\xFAmeros negativos." },\n    { "codigo": "EXE014", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Entrada esgotada", "mensagem": "O programa pediu um valor para `{nome}`, mas n\xE3o h\xE1 mais valores de entrada.", "dica": "Forne\xE7a um valor para cada `leia` que o programa executa." },\n    { "codigo": "EXE015", "fase": "execucao", "tipo": "execucao", "implementado": true, "titulo": "Passo igual a zero", "mensagem": "O passo do `para` valeu 0 na linha {linha}; a contagem nunca avan\xE7aria.", "dica": "O passo precisa ser diferente de zero. Confira o valor da vari\xE1vel usada como passo." },\n    { "codigo": "LEX001", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "S\xEDmbolo desconhecido", "mensagem": "O s\xEDmbolo `{simbolo}` n\xE3o faz parte do Portugu\xEAs Estruturado.", "dica": "Confira se n\xE3o foi um erro de digita\xE7\xE3o. Operadores v\xE1lidos: + - * / % ^ = != < > <= >= <-" },\n    { "codigo": "LEX002", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "Texto ou caractere sem fechar", "mensagem": "O {tipo} que come\xE7a aqui n\xE3o foi fechado antes do fim da linha.", "dica": "Textos abrem e fecham com aspas duplas (\\"...\\"); caracteres, com aspas simples (\'a\'). Sempre na mesma linha." },\n    { "codigo": "LEX003", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "Caractere inv\xE1lido", "mensagem": "Um caractere guarda exatamente um s\xEDmbolo, mas aqui h\xE1 {quantidade}.", "dica": "Para v\xE1rios s\xEDmbolos, use um texto entre aspas duplas: \\"ab\\"." },\n    { "codigo": "LEX004", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "Sequ\xEAncia de escape desconhecida", "mensagem": "A sequ\xEAncia `\\\\{letra}` n\xE3o existe.", "dica": "As sequ\xEAncias v\xE1lidas s\xE3o \\\\\\" (aspas), \\\\\\\\ (barra), \\\\n (nova linha) e \\\\t (tabula\xE7\xE3o). Em caractere, tamb\xE9m \\\\\'." },\n    { "codigo": "LEX005", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "Coment\xE1rio de bloco sem fechar", "mensagem": "O coment\xE1rio que come\xE7a com `/*` n\xE3o foi fechado.", "dica": "Todo `/*` precisa de um `*/`. Sem ele, o resto do programa vira coment\xE1rio." },\n    { "codigo": "LEX006", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "Operador de outra linguagem", "mensagem": "`{encontrado}` \xE9 usado em outras linguagens, mas no COMPO o correto \xE9 `{correto}`.", "dica": "{explicacao}" },\n    { "codigo": "LEX007", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "N\xFAmero misturado com letras", "mensagem": "`{trecho}` mistura n\xFAmero e letras.", "dica": "Multiplica\xE7\xE3o exige `*` (`2 * x`). Nomes n\xE3o podem come\xE7ar com d\xEDgito. Nota\xE7\xE3o cient\xEDfica (1e5) n\xE3o existe: escreva 100000." },\n    { "codigo": "LEX008", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "N\xFAmero grande demais", "mensagem": "O n\xFAmero `{trecho}` est\xE1 fora da faixa que o COMPO consegue representar.", "dica": "Inteiros v\xE3o de -9007199254740991 a 9007199254740991." },\n    { "codigo": "LEX009", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "Nome comprido demais", "mensagem": "O nome `{trecho}` tem mais de {limite} caracteres.", "dica": "Escolha um nome mais curto que ainda diga o que a vari\xE1vel guarda." },\n    { "codigo": "LEX010", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "Ponto e v\xEDrgula desnecess\xE1rio", "mensagem": "O ponto e v\xEDrgula n\xE3o \xE9 usado no Portugu\xEAs Estruturado.", "dica": "Cada comando termina no fim da linha. Para continuar um comando na linha seguinte, termine a linha com v\xEDrgula ou operador." },\n    { "codigo": "LEX011", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "N\xFAmero come\xE7ando com ponto", "mensagem": "O n\xFAmero `{trecho}` precisa de um d\xEDgito antes do ponto.", "dica": "Escreva `0{trecho}`." },\n    { "codigo": "LEX012", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "Aspas tipogr\xE1ficas", "mensagem": "As aspas `{encontrado}` s\xE3o tipogr\xE1ficas (copiadas de um editor de texto) e n\xE3o funcionam no c\xF3digo.", "dica": "Digite aspas retas: \\" para texto e \' para caractere." },\n    { "codigo": "LEX013", "fase": "lexico", "tipo": "sintaxe", "implementado": true, "titulo": "Ponto solto", "mensagem": "Um ponto solto n\xE3o faz parte do Portugu\xEAs Estruturado.", "dica": "O ponto s\xF3 aparece dentro de n\xFAmeros decimais (3.14). Comandos n\xE3o terminam em ponto." },\n    { "codigo": "SEM001", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Nome n\xE3o declarado", "mensagem": "`{nome}` n\xE3o foi declarado.{sugestao}", "dica": "Toda vari\xE1vel precisa ser declarada antes do uso, por exemplo `inteiro {nome}`. Confira tamb\xE9m a grafia." },\n    { "codigo": "SEM002", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Nome j\xE1 declarado", "mensagem": "`{nome}` j\xE1 foi declarado na linha {linha}.", "dica": "Cada nome s\xF3 pode ser declarado uma vez no mesmo escopo." },\n    { "codigo": "SEM003", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Tipos incompat\xEDveis na opera\xE7\xE3o", "mensagem": "N\xE3o \xE9 poss\xEDvel usar `{operador}` entre {tipoEsq} e {tipoDir}.", "dica": "Converta um dos lados (`como_texto`, `como_inteiro`, `como_real`) ou separe os itens com v\xEDrgula no `escreva`." },\n    { "codigo": "SEM004", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Atribui\xE7\xE3o incompat\xEDvel", "mensagem": "A vari\xE1vel `{nome}` guarda {tipoVar}, mas o valor \xE9 {tipoValor}.", "dica": "O valor guardado precisa ter o tipo da vari\xE1vel. Revise a declara\xE7\xE3o ou converta o valor." },\n    { "codigo": "SEM005", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Condi\xE7\xE3o que n\xE3o \xE9 l\xF3gica", "mensagem": "A condi\xE7\xE3o precisa ser verdadeira ou falsa, mas aqui resulta em {tipo}.", "dica": "Compare explicitamente: em vez de `se n entao`, escreva `se n > 0 entao`." },\n    { "codigo": "SEM006", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Real para inteiro sem convers\xE3o", "mensagem": "Um valor real n\xE3o pode ser guardado em um inteiro automaticamente.", "dica": "Use `trunca` (descarta os decimais) ou `arredonda` (aproxima)." },\n    { "codigo": "SEM007", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Constante alterada", "mensagem": "`{nome}` \xE9 uma constante e n\xE3o pode mudar.", "dica": "Se o valor precisa mudar, use uma vari\xE1vel." },\n    { "codigo": "SEM008", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Fun\xE7\xE3o sem retorno em algum caminho", "mensagem": "A fun\xE7\xE3o `{nome}` pode terminar sem devolver valor.", "dica": "Toda fun\xE7\xE3o deve executar `retorne` em todos os caminhos poss\xEDveis." },\n    { "codigo": "SEM009", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Argumentos n\xE3o combinam com par\xE2metros", "mensagem": "`{nome}` espera {esperado} argumento(s), mas recebeu {recebido}.", "dica": "Confira a defini\xE7\xE3o: cada argumento corresponde a um par\xE2metro, na mesma ordem e com o mesmo tipo." },\n    { "codigo": "SEM010", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Procedimento usado como valor", "mensagem": "`{nome}` \xE9 um procedimento e n\xE3o devolve valor.", "dica": "Chame-o como comando isolado, ou use uma fun\xE7\xE3o se precisa de um resultado." },\n    { "codigo": "SEM011", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "`interrompa`/`continue` fora de repeti\xE7\xE3o", "mensagem": "`{comando}` s\xF3 faz sentido dentro de `enquanto`, `para` ou `repita`.", "dica": "Mova o comando para dentro do la\xE7o." },\n    { "codigo": "SEM012", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Vari\xE1vel de controle alterada", "mensagem": "A vari\xE1vel `{nome}` controla o `para` e n\xE3o pode ser alterada dentro dele.", "dica": "Quem controla a contagem \xE9 o `para`. Use outra vari\xE1vel." },\n    { "codigo": "SEM013", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Uso incorreto de \xEDndices", "mensagem": "Uso incorreto de \xEDndices: `{nome}` {problema}.", "dica": "Vetor usa um \xEDndice; matriz, dois (linha e coluna). O \xEDndice deve ser inteiro." },\n    { "codigo": "SEM014", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Tamanho de vetor n\xE3o constante", "mensagem": "O tamanho de um vetor ou matriz precisa ser um n\xFAmero ou uma constante.", "dica": "Declare `constante inteiro N <- 10` e use `inteiro v[N]`." },\n    { "codigo": "SEM015", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "`retorne` fora de subprograma", "mensagem": "`retorne` s\xF3 existe dentro de fun\xE7\xE3o ou procedimento.", "dica": "O bloco principal termina em `fim`." },\n    { "codigo": "SEM016", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "`ref` sem vari\xE1vel", "mensagem": "O par\xE2metro `{nome}` \xE9 `ref` e exige uma vari\xE1vel como argumento.", "dica": "Passe uma vari\xE1vel (ou posi\xE7\xE3o de vetor), n\xE3o um valor ou c\xE1lculo." },\n    { "codigo": "SEM017", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Subprograma usado como vari\xE1vel", "mensagem": "`{nome}` \xE9 {tipoSub}, n\xE3o uma vari\xE1vel.", "dica": "Para usar {tipoSub}, escreva os par\xEAnteses com os argumentos: `{nome}(...)`." },\n    { "codigo": "SEM018", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Vari\xE1vel usada como fun\xE7\xE3o", "mensagem": "`{nome}` \xE9 uma vari\xE1vel, n\xE3o uma fun\xE7\xE3o.", "dica": "Par\xEAnteses chamam fun\xE7\xF5es. Para pegar uma posi\xE7\xE3o de vetor, use colchetes: `{nome}[i]`." },\n    { "codigo": "SEM019", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Quantidade de valores da lista", "mensagem": "A lista de `{nome}` tem {recebido} valor(es), mas o tamanho declarado \xE9 {esperado}.", "dica": "A quantidade de valores entre `{ }` precisa ser igual ao tamanho declarado." },\n    { "codigo": "SEM020", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Lista de valores no lugar errado", "mensagem": "`{nome}` {problema}.", "dica": "Listas `{ }` s\xF3 inicializam vetores e matrizes. Vari\xE1veis simples recebem um \xFAnico valor." },\n    { "codigo": "SEM021", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "`retorne` n\xE3o combina com o subprograma", "mensagem": "{problema}", "dica": "Fun\xE7\xE3o devolve valor (`retorne valor`); procedimento termina com `retorne` sem valor." },\n    { "codigo": "SEM022", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Tipo do valor de retorno", "mensagem": "A fun\xE7\xE3o `{nome}` devolve {tipoFuncao}, mas este `retorne` entrega {tipoValor}.", "dica": "O valor devolvido precisa ter o tipo declarado no cabe\xE7alho da fun\xE7\xE3o." },\n    { "codigo": "SEM023", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "`caso` repetido", "mensagem": "O valor {valor} j\xE1 aparece em outro `caso` (linha {linha}).", "dica": "Cada valor s\xF3 pode aparecer em um `caso`; sen\xE3o n\xE3o d\xE1 para saber qual bloco executar." },\n    { "codigo": "SEM024", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "`caso` precisa ser valor fixo", "mensagem": "Um `caso` aceita apenas n\xFAmero, texto, caractere ou constante.", "dica": "Declare uma constante para o valor e use o nome dela no `caso`." },\n    { "codigo": "SEM025", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Tamanho de vetor inv\xE1lido", "mensagem": "O tamanho de um vetor ou matriz precisa ser maior que zero (aqui \xE9 {valor}).", "dica": "Um vetor com {valor} posi\xE7\xF5es n\xE3o guarda nada. Use 1 ou mais." },\n    { "codigo": "SEM026", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Passo zero", "mensagem": "O passo do `para` n\xE3o pode ser zero.", "dica": "Com passo 0 a contagem nunca avan\xE7aria. Use 1, -1 ou outro valor diferente de zero." },\n    { "codigo": "SEM027", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Tipo de argumento incorreto", "mensagem": "O argumento {posicao} de `{nome}` deveria ser {esperado}, mas \xE9 {recebido}.", "dica": "Confira a ordem e o tipo dos argumentos. Para converter, use `como_inteiro`, `como_real`, `como_texto`, `trunca` ou `arredonda`." },\n    { "codigo": "SEM028", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Forma do argumento incorreta", "mensagem": "O argumento {posicao} de `{nome}` deveria ser {esperado}, mas \xE9 {recebido}.", "dica": "Vetores e matrizes s\xE3o passados inteiros, sem \xEDndice (`v`), e s\xF3 para par\xE2metros declarados com `[]`." },\n    { "codigo": "SEM029", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "`para` exige inteiros", "mensagem": "{onde} do `para` precisa ser inteiro, mas aqui \xE9 {tipo}.", "dica": "A contagem do `para` \xE9 feita com n\xFAmeros inteiros. Para passos fracionados, use `enquanto`." },\n    { "codigo": "SEM030", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Texto n\xE3o pode ser alterado por posi\xE7\xE3o", "mensagem": "N\xE3o \xE9 poss\xEDvel mudar uma letra de `{nome}` pelo \xEDndice.", "dica": "Textos s\xF3 podem ser lidos por posi\xE7\xE3o (`{nome}[i]`). Monte um novo texto com `+`." },\n    { "codigo": "SEM031", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Fun\xE7\xE3o usada como comando", "mensagem": "`{nome}` devolve um valor, e ele seria jogado fora.", "dica": "Guarde ou mostre o resultado: `x <- {nome}(...)` ou `escreva {nome}(...)`." },\n    { "codigo": "SEM032", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "`escolha` com tipo n\xE3o permitido", "mensagem": "O `escolha` n\xE3o aceita express\xF5es do tipo {tipo}.", "dica": "Use `escolha` com inteiro, caractere ou texto. Para real ou l\xF3gico, use `se`." },\n    { "codigo": "SEM033", "fase": "semantico", "tipo": "semantico", "implementado": true, "titulo": "Operador un\xE1rio com tipo inv\xE1lido", "mensagem": "N\xE3o \xE9 poss\xEDvel usar `{operador}` com {tipo}.", "dica": "`-` vale para n\xFAmeros e `nao` para valores l\xF3gicos." },\n    { "codigo": "SIN001", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou `entao`", "mensagem": "Depois da condi\xE7\xE3o do `se` (linha {linha}) falta a palavra `entao`.", "dica": "A estrutura \xE9 `se condicao entao`." },\n    { "codigo": "SIN002", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Bloco sem fechar", "mensagem": "O `{abre}` da linha {linha} n\xE3o foi fechado: falta `{fecha}`.", "dica": "Todo bloco aberto precisa do seu fechamento. Confira a indenta\xE7\xE3o." },\n    { "codigo": "SIN003", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Fechamento sem abertura", "mensagem": "`{fecha}` na linha {linha} n\xE3o tem um bloco aberto para fechar.", "dica": "Sobrou um fechamento ou faltou o comando que abre o bloco." },\n    { "codigo": "SIN004", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Fechamento trocado", "mensagem": "Encontrei `{encontrado}`, mas o bloco aberto na linha {linha} se fecha com `{esperado}`.", "dica": "Cada estrutura tem o seu fechamento: se/fimse, enquanto/fimenquanto, para/fimpara..." },\n    { "codigo": "SIN005", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Compara\xE7\xE3o encadeada", "mensagem": "N\xE3o \xE9 poss\xEDvel encadear compara\xE7\xF5es como `a < b < c`.", "dica": "Escreva cada compara\xE7\xE3o inteira e ligue-as com `e`: `a < b e b < c`." },\n    { "codigo": "SIN006", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou uma express\xE3o", "mensagem": "Esperava um valor ou c\xE1lculo depois de `{depois}`, mas encontrei {encontrado}.", "dica": "Falta algo \xE0 direita? Confira se a linha n\xE3o terminou cedo demais." },\n    { "codigo": "SIN007", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "`=` usado para guardar valor", "mensagem": "Na linha {linha}, `=` compara valores; ele n\xE3o guarda.", "dica": "Para guardar um valor em uma vari\xE1vel, use a seta: `x <- 5`." },\n    { "codigo": "SIN008", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou `faca`", "mensagem": "Depois da condi\xE7\xE3o do `{comando}` (linha {linha}) falta a palavra `faca`.", "dica": "A estrutura \xE9 `{modelo}`." },\n    { "codigo": "SIN009", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou `ate`", "mensagem": "O `{comando}` da linha {linha} precisa de `ate`.", "dica": "`repita` termina com `ate condicao`; `para` usa `de inicio ate fim`." },\n    { "codigo": "SIN010", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Delimitador sem par", "mensagem": "O `{simbolo}` da linha {linha} n\xE3o foi fechado.", "dica": "Conte: cada `(` precisa de um `)`, cada `[` de um `]` e cada `{` de um `}`." },\n    { "codigo": "SIN011", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Comando fora de lugar", "mensagem": "O comando da linha {linha} est\xE1 fora do bloco `inicio ... fim`.", "dica": "Tudo o que executa fica entre `inicio` e `fim`; s\xF3 constantes, fun\xE7\xF5es e procedimentos ficam antes." },\n    { "codigo": "SIN012", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou `inicio` ou `fim`", "mensagem": "O programa precisa do bloco principal `inicio ... fim`.", "dica": "Todo algoritmo come\xE7a em `inicio` e termina em `fim`." },\n    { "codigo": "SIN013", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Dois comandos na mesma linha", "mensagem": "H\xE1 dois comandos na linha {linha}; cada comando ocupa uma linha.", "dica": "Quebre a linha entre os comandos." },\n    { "codigo": "SIN014", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Palavra reservada como nome", "mensagem": "`{nome}` \xE9 uma palavra reservada e n\xE3o pode ser usada como nome.", "dica": "Escolha outro nome para a vari\xE1vel." },\n    { "codigo": "SIN015", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou v\xEDrgula", "mensagem": "Entre `{antes}` e `{depois}` falta uma v\xEDrgula.", "dica": "Itens de uma lista (`escreva`, `leia`, argumentos) s\xE3o separados por v\xEDrgula." },\n    { "codigo": "SIN016", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Subprograma no lugar errado", "mensagem": "Fun\xE7\xF5es e procedimentos n\xE3o podem ficar dentro de outro bloco (linha {linha}).", "dica": "Defina fun\xE7\xF5es e procedimentos antes de `inicio`, cada um fora dos demais." },\n    { "codigo": "SIN017", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Comando desconhecido", "mensagem": "`{nome}` n\xE3o \xE9 um comando do COMPO.{sugestao}", "dica": "Confira a grafia. Uma linha come\xE7a com um comando (`leia`, `escreva`, `se`...), com um tipo (`inteiro x`) ou com uma atribui\xE7\xE3o (`x <- valor`)." },\n    { "codigo": "SIN018", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Esperava um comando", "mensagem": "Esperava o in\xEDcio de um comando, mas encontrei {encontrado}.", "dica": "Confira se n\xE3o sobrou uma palavra de uma estrutura anterior (`entao`, `faca`...) ou se a linha come\xE7a corretamente." },\n    { "codigo": "SIN019", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Sobrou algo no fim do comando", "mensagem": "Depois de `{antes}` esperava o fim da linha, mas encontrei `{depois}`.", "dica": "Cada comando ocupa uma linha. Falta uma v\xEDrgula ou um operador (+, -, *, /) entre os valores?" },\n    { "codigo": "SIN020", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "`nao` no lugar errado", "mensagem": "`nao` n\xE3o pode ser usado aqui, no meio de uma compara\xE7\xE3o ou de um c\xE1lculo.", "dica": "Coloque a nega\xE7\xE3o entre par\xEAnteses, como em `x = (nao y)`, ou reescreva a condi\xE7\xE3o." },\n    { "codigo": "SIN021", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou o nome", "mensagem": "Depois de `{depois}` esperava um nome, mas encontrei {encontrado}.", "dica": "Escolha um nome come\xE7ando por letra, como `idade` ou `total_compras`." },\n    { "codigo": "SIN022", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "`leia` s\xF3 recebe vari\xE1veis", "mensagem": "`leia` s\xF3 recebe vari\xE1veis, mas encontrei {encontrado}.", "dica": "Mostre a pergunta com `escreva` na linha anterior e use `leia` s\xF3 com o nome da vari\xE1vel." },\n    { "codigo": "SIN023", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "`senao` com algo na mesma linha", "mensagem": "`senao` precisa ficar sozinho na linha.", "dica": "Para decidir de novo no caminho alternativo, abra um novo `se` na linha seguinte, dentro do `senao`, com seu pr\xF3prio `fimse`." },\n    { "codigo": "SIN024", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou `caso`", "mensagem": "Dentro do `escolha` esperava `caso` ou `outrocaso`, mas encontrei um comando.", "dica": "Todo comando do `escolha` fica dentro de um `caso valor` ou do `outrocaso`." },\n    { "codigo": "SIN025", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "`caso` recebe valores", "mensagem": "Um `caso` recebe um valor fixo, mas encontrei {encontrado}.", "dica": "Para testar condi\xE7\xF5es como `idade > 18`, use `se`. No `caso`, escreva s\xF3 o valor: `caso 1`." },\n    { "codigo": "SIN026", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Cabe\xE7alho do `para` incompleto", "mensagem": "No `para` da linha {linha} falta a palavra `{palavra}`.", "dica": "A estrutura \xE9 `para variavel de inicio ate fim faca`." },\n    { "codigo": "SIN027", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou `(`", "mensagem": "Depois do nome `{nome}` falta `(` com os par\xE2metros.", "dica": "Mesmo sem par\xE2metros, escreva `nome()`." },\n    { "codigo": "SIN028", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou o tipo de retorno", "mensagem": "A fun\xE7\xE3o precisa dizer o tipo do valor que devolve.", "dica": "Escreva `funcao inteiro nome(...)`, com o tipo antes do nome. Para n\xE3o devolver valor, use `procedimento`." },\n    { "codigo": "SIN029", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Nome sozinho na linha", "mensagem": "`{nome}` sozinho na linha n\xE3o faz nada.", "dica": "Para chamar um procedimento escreva `{nome}()`, com par\xEAnteses. Para guardar um valor, `{nome} <- valor`." },\n    { "codigo": "SIN030", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Faltou operador", "mensagem": "Entre `{antes}` e `{depois}` falta um operador.", "dica": "Multiplica\xE7\xE3o sempre usa `*`: escreva `2 * (x + 1)`." },\n    { "codigo": "SIN031", "fase": "sintatico", "tipo": "sintaxe", "implementado": true, "titulo": "Par\xE2metro sem tipo", "mensagem": "Cada par\xE2metro precisa do tipo antes do nome; encontrei {encontrado}.", "dica": "Escreva, por exemplo, `inteiro n` ou `ref real total`." }\n  ]\n}\n',He=`{
  "meta": {
    "biblioteca": "COMPO \u2014 Biblioteca de Portugu\xEAs Estruturado",
    "versao": "0.1.0",
    "idioma": "pt-BR",
    "publicoAlvo": "Estudantes do ensino m\xE9dio/t\xE9cnico e do primeiro ano universit\xE1rio, sem experi\xEAncia pr\xE9via em programa\xE7\xE3o.",
    "configuracoes": {
      "baseIndice": 0,
      "sensivelAMaiusculas": false,
      "ignoraAcentosEmPalavrasChave": true,
      "declaracaoObrigatoria": true,
      "inicioFimObrigatorio": true,
      "separadorDecimalNoCodigo": ".",
      "separadorDecimalNaEntrada": [
        ".",
        ","
      ],
      "comentarioDeLinha": "//",
      "comentarioDeBloco": [
        "/*",
        "*/"
      ],
      "escapesEmTexto": [
        "\\\\\\"",
        "\\\\\\\\",
        "\\\\n",
        "\\\\t"
      ]
    },
    "niveis": [
      {
        "nivel": 1,
        "nome": "Aprendiz",
        "competencias": "Vari\xE1veis, tipos de dados, entrada e sa\xEDda, operadores aritm\xE9ticos e convers\xF5es b\xE1sicas."
      },
      {
        "nivel": 2,
        "nome": "Codificador",
        "competencias": "Tomada de decis\xE3o: operadores relacionais e l\xF3gicos, se/senao, escolha."
      },
      {
        "nivel": 3,
        "nome": "Dev Ninja",
        "competencias": "Repeti\xE7\xE3o: enquanto, para e repita; contadores, acumuladores e processamento de texto."
      },
      {
        "nivel": 4,
        "nome": "Dev Samurai",
        "competencias": "Vetores, matrizes, fun\xE7\xF5es e procedimentos (modulariza\xE7\xE3o)."
      },
      {
        "nivel": 5,
        "nome": "Dev Jedi",
        "competencias": "Recursos avan\xE7ados e problemas complexos: passagem por refer\xEAncia, recurs\xE3o, decomposi\xE7\xE3o de problemas."
      },
      {
        "nivel": 6,
        "nome": "Mestre dos Algoritmos",
        "competencias": "Dom\xEDnio pleno. N\xE3o introduz comandos novos: consolida estrat\xE9gia, efici\xEAncia e clareza.",
        "semComandosNovos": true
      }
    ],
    "categorias": [
      {
        "id": "estrutura",
        "nome": "Estrutura do programa",
        "ordem": 1,
        "descricao": "Como um algoritmo come\xE7a, termina e \xE9 documentado."
      },
      {
        "id": "entrada-saida",
        "nome": "Entrada e sa\xEDda",
        "ordem": 2,
        "descricao": "Como o algoritmo recebe dados do usu\xE1rio e mostra resultados."
      },
      {
        "id": "tipos-de-dados",
        "nome": "Tipos de dados",
        "ordem": 3,
        "descricao": "Os tipos de informa\xE7\xE3o que uma vari\xE1vel pode guardar."
      },
      {
        "id": "variaveis-constantes",
        "nome": "Vari\xE1veis e constantes",
        "ordem": 4,
        "descricao": "Como guardar e alterar valores na mem\xF3ria."
      },
      {
        "id": "literais",
        "nome": "Literais",
        "ordem": 5,
        "descricao": "Valores escritos diretamente no c\xF3digo."
      },
      {
        "id": "operadores-aritmeticos",
        "nome": "Operadores aritm\xE9ticos",
        "ordem": 6,
        "descricao": "C\xE1lculos matem\xE1ticos."
      },
      {
        "id": "operadores-relacionais",
        "nome": "Operadores relacionais",
        "ordem": 7,
        "descricao": "Compara\xE7\xF5es que resultam em verdadeiro ou falso."
      },
      {
        "id": "operadores-logicos",
        "nome": "Operadores l\xF3gicos",
        "ordem": 8,
        "descricao": "Combina\xE7\xE3o de condi\xE7\xF5es."
      },
      {
        "id": "delimitadores",
        "nome": "Delimitadores",
        "ordem": 9,
        "descricao": "S\xEDmbolos que agrupam e separam elementos."
      },
      {
        "id": "condicionais",
        "nome": "Estruturas condicionais",
        "ordem": 10,
        "descricao": "Decis\xF5es: executar ou n\xE3o, escolher entre caminhos."
      },
      {
        "id": "repeticao",
        "nome": "Estruturas de repeti\xE7\xE3o",
        "ordem": 11,
        "descricao": "Repetir blocos de comandos."
      },
      {
        "id": "vetores-matrizes",
        "nome": "Vetores e matrizes",
        "ordem": 12,
        "descricao": "Conjuntos de valores acessados por posi\xE7\xE3o."
      },
      {
        "id": "modularizacao",
        "nome": "Modulariza\xE7\xE3o",
        "ordem": 13,
        "descricao": "Fun\xE7\xF5es, procedimentos, par\xE2metros e retorno."
      },
      {
        "id": "funcoes-embutidas",
        "nome": "Fun\xE7\xF5es embutidas",
        "ordem": 14,
        "descricao": "Fun\xE7\xF5es prontas da linguagem: matem\xE1tica, texto e convers\xE3o."
      }
    ],
    "estruturaDoPrograma": [
      "Um programa completo segue a ordem: cabe\xE7alho opcional (\`algoritmo\`), constantes, fun\xE7\xF5es e procedimentos, e por fim o bloco principal \`inicio ... fim\`.",
      "Vari\xE1veis s\xE3o declaradas dentro do bloco em que ser\xE3o usadas (\`inicio ... fim\` ou o corpo de uma fun\xE7\xE3o), antes do primeiro uso.",
      "Nos exemplos curtos desta refer\xEAncia, \`inicio\` e \`fim\` s\xE3o omitidos para destacar o comando em estudo (\\"modo trecho\\"). Em um programa completo, tudo o que executa fica entre \`inicio\` e \`fim\`."
    ],
    "identificadores": "Come\xE7am com letra (acentuada ou n\xE3o) ou \`_\`; continuam com letras, d\xEDgitos ou \`_\`; sem espa\xE7os; at\xE9 64 caracteres; n\xE3o diferenciam mai\xFAsculas de min\xFAsculas (\`Idade\` e \`idade\` s\xE3o a mesma vari\xE1vel); n\xE3o podem ser palavras reservadas nem nomes de fun\xE7\xF5es embutidas.",
    "precedencia": [
      {
        "ordem": 1,
        "operadores": "( )   [ ]   chamada de fun\xE7\xE3o",
        "associatividade": "esquerda para direita",
        "observacao": "Par\xEAnteses sempre t\xEAm prioridade: use-os para deixar a inten\xE7\xE3o clara."
      },
      {
        "ordem": 2,
        "operadores": "^",
        "associatividade": "direita para esquerda",
        "observacao": "2 ^ 3 ^ 2 \xE9 2 ^ 9."
      },
      {
        "ordem": 3,
        "operadores": "- (sinal negativo)",
        "associatividade": "direita para esquerda",
        "observacao": "-2 ^ 2 vale -4, como na matem\xE1tica."
      },
      {
        "ordem": 4,
        "operadores": "*   /   div   %   mod",
        "associatividade": "esquerda para direita",
        "observacao": ""
      },
      {
        "ordem": 5,
        "operadores": "+   -",
        "associatividade": "esquerda para direita",
        "observacao": ""
      },
      {
        "ordem": 6,
        "operadores": "=   !=   <   >   <=   >=",
        "associatividade": "n\xE3o associativos",
        "observacao": "a < b < c \xE9 erro de sintaxe; escreva a < b e b < c."
      },
      {
        "ordem": 7,
        "operadores": "nao",
        "associatividade": "direita para esquerda",
        "observacao": "\`nao a > b\` significa \`nao (a > b)\`: o \`nao\` vale para a compara\xE7\xE3o inteira."
      },
      {
        "ordem": 8,
        "operadores": "e",
        "associatividade": "esquerda para direita",
        "observacao": ""
      },
      {
        "ordem": 9,
        "operadores": "ou",
        "associatividade": "esquerda para direita",
        "observacao": "\`e\` tem prioridade sobre \`ou\`."
      }
    ],
    "precedenciaNota": "A atribui\xE7\xE3o \`<-\` \xE9 um comando, n\xE3o um operador: ela n\xE3o aparece dentro de express\xF5es.",
    "conversoes": [
      {
        "de": "inteiro",
        "para": "real",
        "regra": "Autom\xE1tica. Em \`real x <- 3\`, x vale 3.0; em \`2 + 0.5\`, o 2 vira 2.0."
      },
      {
        "de": "real",
        "para": "inteiro",
        "regra": "Nunca autom\xE1tica (erro sem\xE2ntico). Use \`trunca\`, \`arredonda\` ou \`como_inteiro\`."
      },
      {
        "de": "inteiro / real / l\xF3gico",
        "para": "texto",
        "regra": "Nunca autom\xE1tica. Use \`como_texto\` ou separe os itens com v\xEDrgula em \`escreva\`."
      },
      {
        "de": "texto",
        "para": "inteiro / real",
        "regra": "Nunca autom\xE1tica. Use \`como_inteiro\` ou \`como_real\`."
      },
      {
        "de": "caractere",
        "para": "texto",
        "regra": "Autom\xE1tica: um caractere \xE9 um texto de tamanho 1 (\`\\"Oi \\" + 'x'\` \xE9 permitido)."
      },
      {
        "de": "qualquer valor",
        "para": "l\xF3gico",
        "regra": "Nunca. N\xE3o existe \\"verdadeiro porque \xE9 diferente de zero\\": use uma compara\xE7\xE3o expl\xEDcita."
      },
      {
        "de": "operador /",
        "para": "resultado",
        "regra": "Sempre produz real: 7 / 2 vale 3.5, e 6 / 3 vale 2.0."
      },
      {
        "de": "operadores div, %, mod",
        "para": "resultado",
        "regra": "Exigem operandos inteiros e produzem inteiro."
      }
    ],
    "escopo": [
      "Vari\xE1veis declaradas em \`inicio ... fim\` ou no corpo de uma fun\xE7\xE3o/procedimento s\xE3o locais a ele: valem da linha da declara\xE7\xE3o at\xE9 o fim do subprograma.",
      "Constantes declaradas antes de \`inicio\` s\xE3o globais e vis\xEDveis em todos os subprogramas.",
      "N\xE3o existem vari\xE1veis globais alter\xE1veis (decis\xE3o did\xE1tica): dados circulam por par\xE2metros e retorno.",
      "Par\xE2metros s\xE3o locais. S\xE3o passados por valor (c\xF3pia), exceto vetores e matrizes e os marcados com \`ref\`, que s\xE3o passados por refer\xEAncia.",
      "N\xE3o \xE9 permitido redeclarar um nome no mesmo escopo nem usar palavra reservada ou nome de fun\xE7\xE3o embutida como identificador.",
      "A vari\xE1vel de controle do \`para\` deve estar declarada e n\xE3o pode ser alterada dentro do la\xE7o.",
      "Vari\xE1vel declarada sem valor inicial fica \\"sem valor\\": l\xEA-la antes de atribuir gera um erro explicativo (o passo a passo mostra \`?\`)."
    ],
    "tiposDeErro": [
      {
        "id": "sintaxe",
        "nome": "Erro de sintaxe",
        "definicao": "O texto n\xE3o obedece \xE0s regras de escrita da linguagem; o programa nem chega a executar.",
        "exemplo": "\`se idade >= 18\` sem \`entao\`."
      },
      {
        "id": "semantico",
        "nome": "Erro sem\xE2ntico",
        "definicao": "A frase est\xE1 bem escrita, mas n\xE3o faz sentido: tipos incompat\xEDveis, vari\xE1vel n\xE3o declarada, uso indevido de um comando.",
        "exemplo": "\`idade + nome\` (n\xFAmero com texto)."
      },
      {
        "id": "logico",
        "nome": "Erro l\xF3gico",
        "definicao": "O programa executa, mas produz um resultado diferente do esperado.",
        "exemplo": "\`idade > 18\` deixa de fora quem tem exatamente 18 anos."
      },
      {
        "id": "conceitual",
        "nome": "Erro conceitual",
        "definicao": "A ideia por tr\xE1s do comando foi mal compreendida.",
        "exemplo": "Achar que \`repita ... ate cond\` repete enquanto a condi\xE7\xE3o for verdadeira."
      },
      {
        "id": "estrategia",
        "nome": "Erro de estrat\xE9gia",
        "definicao": "A abordagem escolhida \xE9 inadequada ao problema, mesmo que o c\xF3digo funcione.",
        "exemplo": "Escrever 100 comandos \`escreva\` em vez de usar uma repeti\xE7\xE3o."
      }
    ]
  },
  "estatisticas": {
    "totalEntradas": 69,
    "porCategoria": {
      "estrutura": 3,
      "entrada-saida": 3,
      "tipos-de-dados": 5,
      "variaveis-constantes": 3,
      "literais": 4,
      "operadores-aritmeticos": 7,
      "operadores-relacionais": 6,
      "operadores-logicos": 3,
      "delimitadores": 2,
      "condicionais": 2,
      "repeticao": 5,
      "vetores-matrizes": 3,
      "modularizacao": 5,
      "funcoes-embutidas": 18
    },
    "porNivel": {
      "1": 26,
      "2": 19,
      "3": 14,
      "4": 9,
      "5": 1
    },
    "porStatus": {
      "mvp": 56,
      "v2": 13
    },
    "palavrasReservadas": 44,
    "funcoesEmbutidas": 18,
    "errosComunsDocumentados": 155
  },
  "palavrasReservadas": [
    "algoritmo",
    "ate",
    "caractere",
    "caso",
    "constante",
    "continue",
    "de",
    "div",
    "e",
    "enquanto",
    "entao",
    "escolha",
    "escreva",
    "escreva_sem_quebra",
    "faca",
    "falso",
    "fim",
    "fimenquanto",
    "fimescolha",
    "fimfuncao",
    "fimpara",
    "fimprocedimento",
    "fimse",
    "funcao",
    "inicio",
    "inteiro",
    "interrompa",
    "leia",
    "logico",
    "mod",
    "nao",
    "ou",
    "outrocaso",
    "para",
    "passo",
    "procedimento",
    "real",
    "ref",
    "repita",
    "retorne",
    "se",
    "senao",
    "texto",
    "verdadeiro"
  ],
  "funcoesEmbutidas": [
    "abs",
    "aleatorio",
    "arredonda",
    "como_inteiro",
    "como_real",
    "como_texto",
    "copia",
    "maiusculo",
    "maximo",
    "minimo",
    "minusculo",
    "piso",
    "posicao",
    "potencia",
    "raiz",
    "tamanho",
    "teto",
    "trunca"
  ],
  "entradas": [
    {
      "id": "algoritmo",
      "nome": "ALGORITMO",
      "categoria": "estrutura",
      "tipo": "comando",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "algoritmo",
          "papel": "cabecalho",
          "aliases": []
        }
      ],
      "sintaxe": "algoritmo \\"nome do algoritmo\\"",
      "resumo": "D\xE1 um nome ao algoritmo. \xC9 um cabe\xE7alho opcional, apenas informativo.",
      "descricao": "Aparece na primeira linha do programa e identifica o que o algoritmo faz. N\xE3o executa nenhuma a\xE7\xE3o: serve para documentar o objetivo da solu\xE7\xE3o e para criar o h\xE1bito de nomear aquilo que se constr\xF3i.",
      "funcionalidades": [
        "Identifica o algoritmo por meio de um nome escrito entre aspas duplas.",
        "O nome \xE9 exibido no t\xEDtulo da \xE1rea de execu\xE7\xE3o.",
        "Pode ser omitido sem alterar o comportamento do programa."
      ],
      "exemplo": {
        "codigo": "algoritmo \\"M\xE9dia de duas notas\\"\\n\\ninicio\\n    // comandos do algoritmo\\nfim",
        "explicacao": "A primeira linha s\xF3 d\xE1 nome ao programa; a execu\xE7\xE3o come\xE7a em \`inicio\`."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Nada \xE9 executado. O nome \xE9 apenas guardado para ser exibido ao aluno.",
      "conceito": "Nomear e documentar uma solu\xE7\xE3o.",
      "errosComuns": [
        {
          "erro": "Escrever o nome sem aspas.",
          "tipoErro": "sintaxe",
          "dica": "O nome \xE9 um texto: coloque-o entre aspas duplas."
        },
        {
          "erro": "Escrever o cabe\xE7alho depois de \`inicio\`.",
          "tipoErro": "sintaxe",
          "dica": "O cabe\xE7alho \xE9 sempre a primeira linha do programa."
        }
      ],
      "equivalentes": {
        "c": "// M\xE9dia de duas notas\\n// (C n\xE3o tem cabe\xE7alho de programa; usa-se um coment\xE1rio)",
        "pascal": "program MediaDeDuasNotas;"
      },
      "relacionados": [
        "inicio-fim",
        "comentario"
      ],
      "snippets": [
        {
          "rotulo": "algoritmo (esqueleto completo)",
          "texto": "algoritmo \\"\${1:nome do algoritmo}\\"\\n\\ninicio\\n    $0\\nfim"
        }
      ]
    },
    {
      "id": "inicio-fim",
      "nome": "INICIO / FIM",
      "categoria": "estrutura",
      "tipo": "comando",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "inicio",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "fim",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "inicio\\n    comandos\\nfim",
      "resumo": "Delimita o bloco principal: onde o algoritmo come\xE7a e onde termina.",
      "descricao": "Tudo o que est\xE1 entre \`inicio\` e \`fim\` \xE9 o corpo do algoritmo e \xE9 executado de cima para baixo, uma linha por vez (execu\xE7\xE3o sequencial). Constantes, fun\xE7\xF5es e procedimentos ficam antes de \`inicio\`; as vari\xE1veis s\xE3o declaradas dentro do bloco.",
      "funcionalidades": [
        "Marca o ponto de partida da execu\xE7\xE3o.",
        "Marca o ponto final: ao chegar em \`fim\`, o programa termina.",
        "Dentro do bloco, os comandos executam na ordem em que foram escritos."
      ],
      "exemplo": {
        "codigo": "inicio\\n    escreva \\"Ol\xE1, mundo!\\"\\nfim",
        "explicacao": "O programa mostra uma mensagem e termina."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O programa executa cada comando na ordem, do primeiro ao \xFAltimo, e ao chegar em \`fim\` encerra a execu\xE7\xE3o.",
      "conceito": "Execu\xE7\xE3o sequencial.",
      "errosComuns": [
        {
          "erro": "Esquecer o \`fim\`.",
          "tipoErro": "sintaxe",
          "dica": "Todo \`inicio\` precisa de um \`fim\`. Confira se cada bloco aberto foi fechado."
        },
        {
          "erro": "Escrever comandos depois do \`fim\`.",
          "tipoErro": "sintaxe",
          "dica": "Tudo o que deve ser executado precisa estar entre \`inicio\` e \`fim\`."
        }
      ],
      "equivalentes": {
        "c": "int main(void) {\\n    /* comandos */\\n    return 0;\\n}",
        "pascal": "begin\\n  { comandos }\\nend."
      },
      "relacionados": [
        "algoritmo",
        "declaracao-variavel",
        "funcao"
      ],
      "snippets": [
        {
          "rotulo": "inicio ... fim",
          "texto": "inicio\\n    $0\\nfim"
        }
      ]
    },
    {
      "id": "comentario",
      "nome": "COMENT\xC1RIO",
      "categoria": "estrutura",
      "tipo": "construcao",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "//",
          "papel": "comentario",
          "aliases": []
        },
        {
          "token": "/*",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "*/",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "// coment\xE1rio at\xE9 o fim da linha\\n/* coment\xE1rio\\n   de v\xE1rias linhas */",
      "resumo": "Anota\xE7\xE3o para humanos: o computador ignora.",
      "descricao": "Coment\xE1rios explicam o racioc\xEDnio por tr\xE1s do c\xF3digo. Tudo o que vem depois de \`//\` at\xE9 o fim da linha, ou o que est\xE1 entre \`/*\` e \`*/\`, \xE9 ignorado na execu\xE7\xE3o. Bons coment\xE1rios explicam o porqu\xEA, n\xE3o repetem o que a linha j\xE1 diz.",
      "funcionalidades": [
        "\`//\` comenta at\xE9 o fim da linha e pode vir depois de um comando.",
        "\`/* ... */\` comenta v\xE1rios trechos ou linhas.",
        "Ajuda a explicar a estrat\xE9gia do algoritmo e a desativar temporariamente uma linha durante os testes."
      ],
      "exemplo": {
        "codigo": "real base, altura, area\\n// Calcula a \xE1rea de um ret\xE2ngulo\\nleia base, altura\\narea <- base * altura   // base vezes altura\\nescreva area",
        "explicacao": "A primeira anota\xE7\xE3o descreve o objetivo; a segunda lembra a f\xF3rmula. Nenhuma das duas \xE9 executada."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O coment\xE1rio \xE9 descartado antes da execu\xE7\xE3o: n\xE3o muda o resultado do programa.",
      "conceito": "Documenta\xE7\xE3o e legibilidade do c\xF3digo.",
      "errosComuns": [
        {
          "erro": "Abrir \`/*\` e esquecer o \`*/\`.",
          "tipoErro": "sintaxe",
          "dica": "Todo \`/*\` precisa de um \`*/\`; sem ele, o resto do programa vira coment\xE1rio."
        },
        {
          "erro": "Comentar uma linha importante sem querer e achar que o programa \\"parou de funcionar\\".",
          "tipoErro": "logico",
          "dica": "Se um comando sumiu do resultado, confira se ele n\xE3o est\xE1 ap\xF3s um \`//\`."
        }
      ],
      "equivalentes": {
        "c": "// linha\\n/* bloco */",
        "pascal": "// linha\\n{ bloco }   (* bloco *)"
      },
      "relacionados": [
        "algoritmo"
      ],
      "snippets": []
    },
    {
      "id": "leia",
      "nome": "LEIA",
      "categoria": "entrada-saida",
      "tipo": "comando",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "leia",
          "papel": "comando",
          "aliases": []
        }
      ],
      "sintaxe": "leia variavel\\nleia variavel1, variavel2, ...",
      "resumo": "Recebe um valor digitado pelo usu\xE1rio e o guarda em uma vari\xE1vel.",
      "descricao": "Pausa a execu\xE7\xE3o e espera o usu\xE1rio digitar um valor no console. O valor \xE9 convertido para o tipo da vari\xE1vel (inteiro, real, texto, caractere ou l\xF3gico) e armazenado nela. A vari\xE1vel precisa ter sido declarada antes.",
      "funcionalidades": [
        "L\xEA uma vari\xE1vel por vez ou v\xE1rias, separadas por v\xEDrgula: \`leia a, b\`.",
        "Funciona com posi\xE7\xF5es de vetores e matrizes: \`leia notas[i]\`.",
        "Converte a entrada para o tipo da vari\xE1vel; em vari\xE1veis \`real\`, aceita ponto ou v\xEDrgula como separador decimal.",
        "Em vari\xE1veis l\xF3gicas, aceita \`verdadeiro\` ou \`falso\`.",
        "Se o valor digitado n\xE3o combina com o tipo da vari\xE1vel, o console explica o problema e pede o valor novamente."
      ],
      "exemplo": {
        "codigo": "inteiro idade\\nescreva \\"Quantos anos voc\xEA tem?\\"\\nleia idade\\nescreva \\"Voc\xEA tem \\", idade, \\" anos.\\"",
        "explicacao": "A pergunta \xE9 mostrada com \`escreva\`; o \`leia\` espera a resposta e a guarda em \`idade\`."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O programa para e espera. Quando o usu\xE1rio digita um valor e confirma, ele \xE9 guardado na vari\xE1vel e a execu\xE7\xE3o continua na linha seguinte.",
      "conceito": "Entrada de dados.",
      "errosComuns": [
        {
          "erro": "Usar \`leia\` com uma vari\xE1vel que n\xE3o foi declarada.",
          "tipoErro": "semantico",
          "dica": "Declare a vari\xE1vel antes (por exemplo, \`inteiro idade\`) e s\xF3 depois use \`leia\`."
        },
        {
          "erro": "Tentar mostrar a pergunta dentro do \`leia\`: \`leia \\"Digite um n\xFAmero\\", n\`.",
          "tipoErro": "sintaxe",
          "dica": "\`leia\` s\xF3 recebe vari\xE1veis. Mostre a mensagem com \`escreva\` na linha anterior."
        },
        {
          "erro": "Usar uma vari\xE1vel em um c\xE1lculo sem ter lido o valor antes.",
          "tipoErro": "logico",
          "dica": "Confira a ordem dos comandos: o valor precisa existir antes de ser usado."
        }
      ],
      "equivalentes": {
        "c": "scanf(\\"%d\\", &idade);",
        "pascal": "readln(idade);"
      },
      "relacionados": [
        "escreva",
        "declaracao-variavel",
        "atribuicao"
      ],
      "snippets": [
        {
          "rotulo": "leia",
          "texto": "leia \${1:variavel}"
        }
      ]
    },
    {
      "id": "escreva",
      "nome": "ESCREVA",
      "categoria": "entrada-saida",
      "tipo": "comando",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "escreva",
          "papel": "comando",
          "aliases": []
        }
      ],
      "sintaxe": "escreva valor\\nescreva valor1, valor2, ...",
      "resumo": "Mostra valores na tela e passa para a linha seguinte.",
      "descricao": "Exibe no console textos, n\xFAmeros, resultados de express\xF5es e o conte\xFAdo de vari\xE1veis. V\xE1rios itens separados por v\xEDrgula aparecem na mesma linha, um depois do outro. Ao final, o cursor passa para a linha seguinte.",
      "funcionalidades": [
        "Mostra textos escritos entre aspas: \`escreva \\"Ol\xE1\\"\`.",
        "Mostra o valor de vari\xE1veis e de express\xF5es: \`escreva a + b\`.",
        "Combina v\xE1rios itens com v\xEDrgula: \`escreva \\"Soma: \\", soma\`.",
        "Nenhum espa\xE7o \xE9 inserido automaticamente entre os itens: coloque os espa\xE7os dentro dos textos."
      ],
      "exemplo": {
        "codigo": "real media\\nmedia <- (8.0 + 6.0) / 2\\nescreva \\"A m\xE9dia \xE9 \\", media",
        "explicacao": "O texto entre aspas aparece como est\xE1; \`media\` aparece como o valor que ela guarda."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O console exibe os itens, na ordem em que foram escritos, e depois quebra a linha.",
      "conceito": "Sa\xEDda de dados.",
      "errosComuns": [
        {
          "erro": "Colocar o nome da vari\xE1vel entre aspas: \`escreva \\"idade\\"\`.",
          "tipoErro": "logico",
          "dica": "Entre aspas, o computador mostra o texto exatamente como est\xE1. Sem aspas, mostra o valor guardado na vari\xE1vel."
        },
        {
          "erro": "Misturar texto e n\xFAmero com \`+\`: \`escreva \\"Idade: \\" + idade\`.",
          "tipoErro": "semantico",
          "dica": "O \`+\` s\xF3 junta texto com texto. Separe os itens com v\xEDrgula: \`escreva \\"Idade: \\", idade\`."
        },
        {
          "erro": "Esquecer a v\xEDrgula entre os itens.",
          "tipoErro": "sintaxe",
          "dica": "Cada item de um \`escreva\` \xE9 separado do pr\xF3ximo por uma v\xEDrgula."
        }
      ],
      "equivalentes": {
        "c": "printf(\\"Idade: %d\\\\n\\", idade);",
        "pascal": "writeln('Idade: ', idade);"
      },
      "relacionados": [
        "escreva-sem-quebra",
        "leia",
        "literal-texto"
      ],
      "snippets": [
        {
          "rotulo": "escreva",
          "texto": "escreva \${1:\\"texto\\"}"
        }
      ]
    },
    {
      "id": "escreva-sem-quebra",
      "nome": "ESCREVA_SEM_QUEBRA",
      "categoria": "entrada-saida",
      "tipo": "comando",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "mvp",
      "tokens": [
        {
          "token": "escreva_sem_quebra",
          "papel": "comando",
          "aliases": []
        }
      ],
      "sintaxe": "escreva_sem_quebra valor\\nescreva_sem_quebra valor1, valor2, ...",
      "resumo": "Mostra valores na tela sem passar para a linha seguinte.",
      "descricao": "Funciona como \`escreva\`, mas o cursor permanece na mesma linha. \xC9 \xFAtil para montar uma linha aos poucos, dentro de repeti\xE7\xF5es: tabelas, desenhos com asteriscos, listas na mesma linha.",
      "funcionalidades": [
        "Permite construir uma linha de sa\xEDda em v\xE1rias etapas.",
        "Combina com \`escreva \\"\\"\` para finalizar a linha quando terminar."
      ],
      "exemplo": {
        "codigo": "inteiro i\\npara i de 1 ate 5 faca\\n    escreva_sem_quebra i, \\" \\"\\nfimpara\\nescreva \\"\\"",
        "explicacao": "Os n\xFAmeros aparecem na mesma linha (1 2 3 4 5); o \`escreva \\"\\"\` final quebra a linha."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O texto \xE9 adicionado \xE0 linha atual do console, e a pr\xF3xima sa\xEDda continua logo depois dele.",
      "conceito": "Sa\xEDda de dados e formata\xE7\xE3o de resultados.",
      "errosComuns": [
        {
          "erro": "Esquecer de quebrar a linha ao final, deixando a sa\xEDda colada com a mensagem seguinte.",
          "tipoErro": "logico",
          "dica": "Depois de montar a linha, use \`escreva \\"\\"\` para passar para a pr\xF3xima."
        },
        {
          "erro": "Usar \`escreva_sem_quebra\` em tudo, deixando a sa\xEDda ileg\xEDvel.",
          "tipoErro": "estrategia",
          "dica": "Use-o apenas quando precisar compor a linha aos poucos; no restante, \`escreva\` basta."
        }
      ],
      "equivalentes": {
        "c": "printf(\\"%d \\", i);",
        "pascal": "write(i, ' ');"
      },
      "relacionados": [
        "escreva",
        "para"
      ],
      "snippets": []
    },
    {
      "id": "inteiro",
      "nome": "INTEIRO",
      "categoria": "tipos-de-dados",
      "tipo": "tipo-de-dado",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "inteiro",
          "papel": "tipo",
          "aliases": []
        }
      ],
      "sintaxe": "inteiro nome\\ninteiro nome1, nome2\\ninteiro nome <- valor",
      "resumo": "N\xFAmeros inteiros, sem parte decimal.",
      "descricao": "Guarda n\xFAmeros inteiros: positivos, negativos ou zero. A faixa garantida vai de -9.007.199.254.740.991 a 9.007.199.254.740.991; passar disso gera um erro de execu\xE7\xE3o explicativo. Use para contagens, idades, quantidades, posi\xE7\xF5es e contadores de repeti\xE7\xE3o.",
      "funcionalidades": [
        "Aceita as opera\xE7\xF5es +, -, *, div, % (resto) e ^.",
        "A divis\xE3o com \`/\` produz um n\xFAmero real; para quociente inteiro use \`div\`.",
        "Pode ser usado como contador de repeti\xE7\xF5es e como \xEDndice de vetores.",
        "Pode ser usado em contextos que pedem \`real\` (convers\xE3o autom\xE1tica)."
      ],
      "exemplo": {
        "codigo": "inteiro idade\\nidade <- 17\\nescreva idade + 1",
        "explicacao": "Declara \`idade\`, guarda 17 e mostra 18."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador reserva um espa\xE7o de mem\xF3ria com o nome \`idade\`, destinado apenas a n\xFAmeros inteiros.",
      "conceito": "Tipos de dados e vari\xE1veis.",
      "errosComuns": [
        {
          "erro": "Guardar um valor com casas decimais em um inteiro: \`idade <- 17.5\`.",
          "tipoErro": "semantico",
          "dica": "Um inteiro n\xE3o tem parte decimal. Use \`real\` ou converta com \`trunca\` ou \`arredonda\`."
        },
        {
          "erro": "Esperar que \`7 / 2\` resulte em 3.",
          "tipoErro": "conceitual",
          "dica": "O operador \`/\` sempre produz real (3.5). Para o quociente inteiro, use \`div\`."
        }
      ],
      "equivalentes": {
        "c": "int idade;",
        "pascal": "var idade: integer;"
      },
      "relacionados": [
        "real",
        "declaracao-variavel",
        "divisao-inteira"
      ],
      "snippets": [
        {
          "rotulo": "inteiro",
          "texto": "inteiro \${1:nome}"
        }
      ]
    },
    {
      "id": "real",
      "nome": "REAL",
      "categoria": "tipos-de-dados",
      "tipo": "tipo-de-dado",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "real",
          "papel": "tipo",
          "aliases": []
        }
      ],
      "sintaxe": "real nome\\nreal nome1, nome2\\nreal nome <- valor",
      "resumo": "N\xFAmeros com parte decimal.",
      "descricao": "Guarda n\xFAmeros com casas decimais, como sal\xE1rios, m\xE9dias e medidas. No c\xF3digo, o separador decimal \xE9 o ponto (\`3.14\`). Valores reais t\xEAm precis\xE3o limitada (cerca de 15 d\xEDgitos): pequenas imprecis\xF5es podem aparecer em c\xE1lculos.",
      "funcionalidades": [
        "Aceita +, -, *, / e ^.",
        "Pode receber valores inteiros (convertidos automaticamente).",
        "Use \`arredonda\` ou \`trunca\` para obter um inteiro a partir de um real.",
        "Na entrada de dados (\`leia\`), aceita ponto ou v\xEDrgula decimal."
      ],
      "exemplo": {
        "codigo": "real salario\\nsalario <- 1500.50\\nescreva salario * 1.1",
        "explicacao": "Guarda um valor com centavos e mostra o valor com 10% de aumento."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador reserva um espa\xE7o de mem\xF3ria para n\xFAmeros com parte decimal.",
      "conceito": "Tipos de dados e precis\xE3o num\xE9rica.",
      "errosComuns": [
        {
          "erro": "Comparar reais com \`=\` ap\xF3s c\xE1lculos, como em \`0.1 + 0.2 = 0.3\`.",
          "tipoErro": "logico",
          "dica": "Computadores guardam reais com pequenas imprecis\xF5es. Compare a diferen\xE7a com uma toler\xE2ncia: \`abs(a - b) < 0.0001\`."
        },
        {
          "erro": "Usar v\xEDrgula como separador decimal no c\xF3digo: \`3,14\`.",
          "tipoErro": "sintaxe",
          "dica": "No c\xF3digo, use o ponto: \`3.14\`. A v\xEDrgula separa itens de uma lista."
        },
        {
          "erro": "Guardar um real em uma vari\xE1vel inteira.",
          "tipoErro": "semantico",
          "dica": "A convers\xE3o real para inteiro nunca \xE9 autom\xE1tica: use \`trunca\` ou \`arredonda\`."
        }
      ],
      "equivalentes": {
        "c": "double salario;",
        "pascal": "var salario: real;"
      },
      "relacionados": [
        "inteiro",
        "arredonda",
        "trunca",
        "literal-numerico"
      ],
      "snippets": [
        {
          "rotulo": "real",
          "texto": "real \${1:nome}"
        }
      ]
    },
    {
      "id": "texto",
      "nome": "TEXTO",
      "categoria": "tipos-de-dados",
      "tipo": "tipo-de-dado",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "texto",
          "papel": "tipo",
          "aliases": []
        }
      ],
      "sintaxe": "texto nome\\ntexto nome <- \\"valor\\"",
      "resumo": "Sequ\xEAncia de caracteres: nomes, frases, palavras.",
      "descricao": "Guarda qualquer sequ\xEAncia de caracteres escrita entre aspas duplas. Mai\xFAsculas e min\xFAsculas fazem diferen\xE7a nos valores (\\"Ana\\" \xE9 diferente de \\"ana\\"). Cada caractere pode ser acessado pela posi\xE7\xE3o, come\xE7ando em 0: \`nome[0]\` \xE9 o primeiro.",
      "funcionalidades": [
        "Junta textos com \`+\`: \`\\"Ol\xE1, \\" + nome\`.",
        "Compara textos com \`=\`, \`!=\`, \`<\`, \`>\`, \`<=\` e \`>=\` (ordem alfab\xE9tica).",
        "Acessa um caractere pela posi\xE7\xE3o: \`nome[0]\` (resultado do tipo \`caractere\`).",
        "Usa fun\xE7\xF5es como \`tamanho\`, \`maiusculo\`, \`minusculo\`, \`posicao\` e \`copia\`."
      ],
      "exemplo": {
        "codigo": "texto nome\\nescreva \\"Qual \xE9 o seu nome?\\"\\nleia nome\\nescreva \\"Ol\xE1, \\" + nome + \\"!\\"",
        "explicacao": "L\xEA um nome e monta a sauda\xE7\xE3o juntando tr\xEAs textos com \`+\`."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador reserva um espa\xE7o de mem\xF3ria para uma sequ\xEAncia de caracteres.",
      "conceito": "Tipos de dados e manipula\xE7\xE3o de texto.",
      "errosComuns": [
        {
          "erro": "Esquecer as aspas em um valor de texto: \`nome <- Ana\`.",
          "tipoErro": "semantico",
          "dica": "Sem aspas, \`Ana\` \xE9 entendido como o nome de uma vari\xE1vel. Para um texto, use \`\\"Ana\\"\`."
        },
        {
          "erro": "Confundir o texto \\"5\\" com o n\xFAmero 5.",
          "tipoErro": "conceitual",
          "dica": "\\"5\\" \xE9 um texto e n\xE3o entra em c\xE1lculos. Converta com \`como_inteiro\` ou \`como_real\`."
        }
      ],
      "equivalentes": {
        "c": "char nome[50];",
        "pascal": "var nome: string;"
      },
      "relacionados": [
        "caractere",
        "literal-texto",
        "tamanho",
        "como-inteiro"
      ],
      "snippets": [
        {
          "rotulo": "texto",
          "texto": "texto \${1:nome}"
        }
      ]
    },
    {
      "id": "caractere",
      "nome": "CARACTERE",
      "categoria": "tipos-de-dados",
      "tipo": "tipo-de-dado",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "caractere",
          "papel": "tipo",
          "aliases": []
        }
      ],
      "sintaxe": "caractere nome\\ncaractere nome <- 'a'",
      "resumo": "Um \xFAnico s\xEDmbolo: uma letra, um d\xEDgito ou um sinal.",
      "descricao": "Guarda exatamente um caractere, escrito entre aspas simples (\`'a'\`, \`'7'\`, \`'?'\`). \xC9 o tipo do resultado de \`texto[posicao]\`. Pode ser usado onde se espera um texto de tamanho 1.",
      "funcionalidades": [
        "Compara caracteres com \`=\`, \`!=\`, \`<\`, \`>\`, \`<=\` e \`>=\`.",
        "Pode ser lido com \`leia\` (o primeiro caractere digitado).",
        "\xC9 convertido automaticamente para texto em concatena\xE7\xF5es."
      ],
      "exemplo": {
        "codigo": "caractere letra\\nletra <- 'A'\\nescreva letra",
        "explicacao": "Guarda a letra A e a mostra na tela."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador reserva um espa\xE7o de mem\xF3ria para um \xFAnico s\xEDmbolo.",
      "conceito": "Tipos de dados.",
      "errosComuns": [
        {
          "erro": "Usar aspas duplas em um caractere: \`letra <- \\"A\\"\`.",
          "tipoErro": "semantico",
          "dica": "Aspas duplas formam um texto; um caractere usa aspas simples: \`'A'\`."
        },
        {
          "erro": "Tentar guardar mais de um s\xEDmbolo: \`letra <- 'AB'\`.",
          "tipoErro": "sintaxe",
          "dica": "Um caractere guarda um \xFAnico s\xEDmbolo. Para uma sequ\xEAncia, use \`texto\`."
        }
      ],
      "equivalentes": {
        "c": "char letra;",
        "pascal": "var letra: char;"
      },
      "relacionados": [
        "texto",
        "literal-caractere"
      ],
      "snippets": [
        {
          "rotulo": "caractere",
          "texto": "caractere \${1:nome}"
        }
      ]
    },
    {
      "id": "logico",
      "nome": "L\xD3GICO",
      "categoria": "tipos-de-dados",
      "tipo": "tipo-de-dado",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "logico",
          "papel": "tipo",
          "aliases": []
        }
      ],
      "sintaxe": "logico nome\\nlogico nome <- verdadeiro",
      "resumo": "Guarda apenas verdadeiro ou falso.",
      "descricao": "\xC9 o tipo das decis\xF5es. S\xF3 pode valer \`verdadeiro\` ou \`falso\`. Toda compara\xE7\xE3o (\`idade >= 18\`) produz um valor l\xF3gico, e \xE9 um valor l\xF3gico que o \`se\`, o \`enquanto\` e o \`repita\` esperam como condi\xE7\xE3o.",
      "funcionalidades": [
        "Guarda o resultado de compara\xE7\xF5es: \`maior <- idade >= 18\`.",
        "Combina-se com \`e\`, \`ou\` e \`nao\`.",
        "Pode ser usado diretamente como condi\xE7\xE3o: \`se maior entao\`.",
        "N\xFAmeros n\xE3o valem como l\xF3gicos: zero n\xE3o \xE9 falso."
      ],
      "exemplo": {
        "codigo": "inteiro idade <- 20\\nlogico maior\\nmaior <- idade >= 18\\nescreva maior",
        "explicacao": "A compara\xE7\xE3o resulta em \`verdadeiro\`, que \xE9 guardado em \`maior\`."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador reserva um espa\xE7o de mem\xF3ria que guarda uma de duas possibilidades.",
      "conceito": "Tipos de dados e l\xF3gica booleana.",
      "errosComuns": [
        {
          "erro": "Escrever \`se maior = verdadeiro entao\` (compara\xE7\xE3o redundante).",
          "tipoErro": "estrategia",
          "dica": "\`maior\` j\xE1 \xE9 l\xF3gico. Basta \`se maior entao\`."
        },
        {
          "erro": "Usar um n\xFAmero como condi\xE7\xE3o: \`se contador entao\`.",
          "tipoErro": "semantico",
          "dica": "Uma condi\xE7\xE3o precisa ser l\xF3gica. Compare explicitamente: \`se contador > 0 entao\`."
        }
      ],
      "equivalentes": {
        "c": "bool aprovado;   // com #include <stdbool.h>",
        "pascal": "var aprovado: boolean;"
      },
      "relacionados": [
        "literal-logico",
        "e",
        "ou",
        "nao",
        "se"
      ],
      "snippets": [
        {
          "rotulo": "logico",
          "texto": "logico \${1:nome}"
        }
      ]
    },
    {
      "id": "declaracao-variavel",
      "nome": "DECLARA\xC7\xC3O DE VARI\xC1VEL",
      "categoria": "variaveis-constantes",
      "tipo": "construcao",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [],
      "sintaxe": "tipo nome\\ntipo nome1, nome2, nome3\\ntipo nome <- valor_inicial",
      "resumo": "Cria uma vari\xE1vel: um espa\xE7o de mem\xF3ria com nome e tipo.",
      "descricao": "Antes de usar uma vari\xE1vel, \xE9 preciso declar\xE1-la, dizendo o tipo de informa\xE7\xE3o que ela guarda e o nome pelo qual ser\xE1 chamada. O nome deve ser claro e representar o que a vari\xE1vel guarda (\`idade\`, \`total_compras\`).",
      "funcionalidades": [
        "Declara uma ou v\xE1rias vari\xE1veis do mesmo tipo: \`inteiro a, b, c\`.",
        "Pode dar um valor inicial na pr\xF3pria declara\xE7\xE3o: \`inteiro soma <- 0\`.",
        "Sem valor inicial, a vari\xE1vel fica \\"sem valor\\": l\xEA-la antes de atribuir gera um erro explicativo.",
        "A vari\xE1vel existe at\xE9 o fim do bloco \`inicio ... fim\` ou da fun\xE7\xE3o em que foi declarada (escopo)."
      ],
      "exemplo": {
        "codigo": "inteiro idade\\nreal salario\\ntexto nome\\nlogico aprovado\\ninteiro soma <- 0",
        "explicacao": "Quatro vari\xE1veis de tipos diferentes; \`soma\` j\xE1 nasce valendo zero."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador separa um espa\xE7o na mem\xF3ria, rotulado com o nome e restrito ao tipo informado.",
      "conceito": "Vari\xE1veis como espa\xE7os de mem\xF3ria nomeados.",
      "errosComuns": [
        {
          "erro": "Usar uma vari\xE1vel sem declar\xE1-la antes.",
          "tipoErro": "semantico",
          "dica": "Todo nome usado em um c\xE1lculo ou em um \`leia\` precisa de uma declara\xE7\xE3o anterior."
        },
        {
          "erro": "Declarar duas vezes o mesmo nome.",
          "tipoErro": "semantico",
          "dica": "Cada nome s\xF3 pode ser declarado uma vez no mesmo escopo."
        },
        {
          "erro": "Usar uma palavra reservada como nome: \`inteiro fim\`.",
          "tipoErro": "sintaxe",
          "dica": "Palavras como \`se\`, \`fim\` e \`para\` t\xEAm significado pr\xF3prio. Escolha outro nome."
        },
        {
          "erro": "Usar um acumulador sem inicializ\xE1-lo: \`soma <- soma + x\` sem \`soma\` ter valor.",
          "tipoErro": "logico",
          "dica": "D\xEA um valor inicial (normalmente 0 para somas e 1 para produtos) antes de come\xE7ar a acumular."
        }
      ],
      "equivalentes": {
        "c": "int idade;\\ndouble salario;\\nint soma = 0;",
        "pascal": "var\\n  idade: integer;\\n  salario: real;\\n  soma: integer;"
      },
      "relacionados": [
        "atribuicao",
        "constante",
        "inteiro",
        "real",
        "texto"
      ],
      "snippets": []
    },
    {
      "id": "atribuicao",
      "nome": "ATRIBUI\xC7\xC3O (<-)",
      "categoria": "variaveis-constantes",
      "tipo": "comando",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "<-",
          "papel": "operador",
          "aliases": [
            ":="
          ]
        }
      ],
      "sintaxe": "variavel <- expressao",
      "resumo": "Guarda o resultado de uma express\xE3o em uma vari\xE1vel.",
      "descricao": "Calcula primeiro o lado direito e s\xF3 depois coloca o resultado na vari\xE1vel do lado esquerdo, substituindo o valor anterior. A seta lembra que o valor \\"vai para\\" a vari\xE1vel. N\xE3o \xE9 uma igualdade matem\xE1tica: \`x <- x + 1\` \xE9 v\xE1lido e significa \\"aumente x em 1\\". A forma \`:=\` (Pascal) tamb\xE9m \xE9 aceita.",
      "funcionalidades": [
        "Substitui o valor antigo pelo novo.",
        "O lado direito pode ser um n\xFAmero, um texto, outra vari\xE1vel, um c\xE1lculo ou o resultado de uma fun\xE7\xE3o.",
        "Funciona com posi\xE7\xF5es de vetores e matrizes: \`notas[0] <- 7.5\`.",
        "Converte inteiro em real automaticamente; o contr\xE1rio exige convers\xE3o expl\xEDcita."
      ],
      "exemplo": {
        "codigo": "inteiro x\\nx <- 5\\nx <- x + 1\\nescreva x",
        "explicacao": "x come\xE7a em 5; depois recebe o valor antigo mais 1; o programa mostra 6."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador avalia a express\xE3o da direita, confere se o tipo combina com o da vari\xE1vel e ent\xE3o guarda o resultado, apagando o valor anterior.",
      "conceito": "Atribui\xE7\xE3o e estado do programa (mem\xF3ria).",
      "errosComuns": [
        {
          "erro": "Usar \`=\` para guardar um valor: \`x = 5\`.",
          "tipoErro": "sintaxe",
          "dica": "No COMPO, \`=\` compara valores. Para guardar, use a seta: \`x <- 5\`."
        },
        {
          "erro": "Escrever ao contr\xE1rio: \`5 <- x\`.",
          "tipoErro": "sintaxe",
          "dica": "O destino (a vari\xE1vel) fica sempre \xE0 esquerda da seta."
        },
        {
          "erro": "Atribuir um texto a uma vari\xE1vel inteira.",
          "tipoErro": "semantico",
          "dica": "O valor guardado precisa ser do tipo da vari\xE1vel. Revise a declara\xE7\xE3o."
        },
        {
          "erro": "Achar que \`x <- y\` faz x e y ficarem \\"ligados\\" para sempre.",
          "tipoErro": "conceitual",
          "dica": "S\xF3 o valor atual de \`y\` \xE9 copiado. Se \`y\` mudar depois, \`x\` continua com o valor antigo."
        }
      ],
      "equivalentes": {
        "c": "x = x + 1;",
        "pascal": "x := x + 1;"
      },
      "relacionados": [
        "declaracao-variavel",
        "igual",
        "constante"
      ],
      "snippets": [
        {
          "rotulo": "atribui\xE7\xE3o",
          "texto": "\${1:variavel} <- \${2:expressao}"
        }
      ]
    },
    {
      "id": "constante",
      "nome": "CONSTANTE",
      "categoria": "variaveis-constantes",
      "tipo": "comando",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "constante",
          "papel": "modificador",
          "aliases": []
        }
      ],
      "sintaxe": "constante tipo NOME <- valor",
      "resumo": "Um valor fixo, com nome, que n\xE3o pode mudar durante a execu\xE7\xE3o.",
      "descricao": "D\xE1 nome a um valor que nunca muda, como \u03C0, uma taxa ou um limite. Torna o c\xF3digo mais leg\xEDvel (\`PI\` diz mais que \`3.14159\`) e permite alterar o valor em um \xFAnico lugar. Por conven\xE7\xE3o, nomes de constantes s\xE3o escritos em MAI\xDASCULAS. Constantes declaradas antes de \`inicio\` valem para todo o programa.",
      "funcionalidades": [
        "Exige um valor na declara\xE7\xE3o.",
        "Qualquer tentativa de alterar a constante gera um erro explicativo.",
        "Pode ser usada como tamanho de vetores e matrizes."
      ],
      "exemplo": {
        "codigo": "constante real PI <- 3.14159\\nreal raio, area\\nraio <- 2\\narea <- PI * raio ^ 2\\nescreva area",
        "explicacao": "\`PI\` \xE9 usado no c\xE1lculo da \xE1rea sem risco de ser alterado por engano."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O valor \xE9 guardado com o nome informado e fica protegido contra altera\xE7\xF5es.",
      "conceito": "Constantes e valores fixos; evitar \\"n\xFAmeros m\xE1gicos\\".",
      "errosComuns": [
        {
          "erro": "Tentar alterar a constante: \`PI <- 3\`.",
          "tipoErro": "semantico",
          "dica": "Constantes n\xE3o mudam. Se o valor precisa mudar, use uma vari\xE1vel."
        },
        {
          "erro": "Declarar a constante sem valor.",
          "tipoErro": "sintaxe",
          "dica": "A constante precisa do valor na declara\xE7\xE3o: \`constante inteiro MAXIMO <- 10\`."
        }
      ],
      "equivalentes": {
        "c": "const double PI = 3.14159;",
        "pascal": "const\\n  PI = 3.14159;"
      },
      "relacionados": [
        "declaracao-variavel",
        "atribuicao",
        "vetor"
      ],
      "snippets": [
        {
          "rotulo": "constante",
          "texto": "constante \${1:tipo} \${2:NOME} <- \${3:valor}"
        }
      ]
    },
    {
      "id": "literal-numerico",
      "nome": "N\xDAMERO (LITERAL)",
      "categoria": "literais",
      "tipo": "literal",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [],
      "sintaxe": "42     -7     3.14     0.5",
      "resumo": "N\xFAmeros escritos diretamente no c\xF3digo.",
      "descricao": "N\xFAmeros sem ponto s\xE3o inteiros (\`42\`); n\xFAmeros com ponto s\xE3o reais (\`3.14\`). O sinal negativo \xE9 um operador aplicado ao n\xFAmero. N\xE3o se usam separadores de milhar (\`1000\`, e n\xE3o \`1.000\`).",
      "funcionalidades": [
        "Inteiros: apenas d\xEDgitos.",
        "Reais: d\xEDgitos, ponto decimal e mais d\xEDgitos (\`2.5\`).",
        "Um inteiro pode ser usado onde se espera um real."
      ],
      "exemplo": {
        "codigo": "real preco\\npreco <- 19.90\\nescreva preco * 3",
        "explicacao": "\`19.90\` \xE9 um literal real."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O valor \xE9 usado exatamente como foi escrito.",
      "conceito": "Valores constantes no c\xF3digo.",
      "errosComuns": [
        {
          "erro": "Usar v\xEDrgula decimal no c\xF3digo: \`3,14\`.",
          "tipoErro": "sintaxe",
          "dica": "No c\xF3digo, o separador decimal \xE9 o ponto: \`3.14\`."
        },
        {
          "erro": "Escrever o ponto de milhar: \`1.000\`.",
          "tipoErro": "logico",
          "dica": "\`1.000\` \xE9 lido como o real 1.0. Para mil, escreva \`1000\`."
        }
      ],
      "equivalentes": {
        "c": "42   3.14",
        "pascal": "42   3.14"
      },
      "relacionados": [
        "inteiro",
        "real"
      ],
      "snippets": []
    },
    {
      "id": "literal-texto",
      "nome": "TEXTO (LITERAL)",
      "categoria": "literais",
      "tipo": "literal",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [],
      "sintaxe": "\\"qualquer sequ\xEAncia de caracteres\\"",
      "resumo": "Textos escritos diretamente no c\xF3digo, entre aspas duplas.",
      "descricao": "Tudo entre aspas duplas \xE9 tratado como texto, exatamente como foi escrito. Dentro do texto, \`\\\\\\"\` representa uma aspa, \`\\\\\\\\\` uma barra, \`\\\\n\` uma quebra de linha e \`\\\\t\` uma tabula\xE7\xE3o.",
      "funcionalidades": [
        "Pode conter letras acentuadas, espa\xE7os, s\xEDmbolos e d\xEDgitos.",
        "Pode ficar vazio: \`\\"\\"\`.",
        "Aceita as sequ\xEAncias especiais \`\\\\n\`, \`\\\\t\`, \`\\\\\\"\` e \`\\\\\\\\\`."
      ],
      "exemplo": {
        "codigo": "escreva \\"Ol\xE1, mundo!\\"\\nescreva \\"Linha 1\\\\nLinha 2\\"",
        "explicacao": "A segunda linha de c\xF3digo mostra duas linhas no console."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O texto \xE9 usado exatamente como foi escrito, sem ser interpretado como comando ou vari\xE1vel.",
      "conceito": "Literais de texto.",
      "errosComuns": [
        {
          "erro": "Esquecer de fechar as aspas.",
          "tipoErro": "sintaxe",
          "dica": "Todo texto abre e fecha com aspas duplas na mesma linha."
        },
        {
          "erro": "Usar aspas simples para um texto com v\xE1rias letras.",
          "tipoErro": "sintaxe",
          "dica": "Aspas simples s\xE3o s\xF3 para um caractere. Textos usam aspas duplas."
        }
      ],
      "equivalentes": {
        "c": "\\"Ol\xE1, mundo!\\"",
        "pascal": "'Ol\xE1, mundo!'"
      },
      "relacionados": [
        "texto",
        "literal-caractere",
        "escreva"
      ],
      "snippets": []
    },
    {
      "id": "literal-caractere",
      "nome": "CARACTERE (LITERAL)",
      "categoria": "literais",
      "tipo": "literal",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [],
      "sintaxe": "'a'     '7'     '?'",
      "resumo": "Um \xFAnico s\xEDmbolo escrito entre aspas simples.",
      "descricao": "Representa exatamente um caractere. Diferente do texto, que usa aspas duplas e pode ter qualquer tamanho.",
      "funcionalidades": [
        "Pode ser comparado com outros caracteres.",
        "\xC9 o tipo de \`texto[posicao]\`."
      ],
      "exemplo": {
        "codigo": "caractere inicial\\ntexto nome <- \\"Ana\\"\\ninicial <- nome[0]\\nescreva inicial",
        "explicacao": "Pega o primeiro caractere do nome e mostra A."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O s\xEDmbolo \xE9 usado exatamente como foi escrito.",
      "conceito": "Literais de caractere.",
      "errosComuns": [
        {
          "erro": "Escrever \`'ab'\` com mais de um s\xEDmbolo.",
          "tipoErro": "sintaxe",
          "dica": "Aspas simples guardam um \xFAnico s\xEDmbolo. Para mais, use aspas duplas."
        }
      ],
      "equivalentes": {
        "c": "'a'",
        "pascal": "'a'"
      },
      "relacionados": [
        "caractere",
        "literal-texto"
      ],
      "snippets": []
    },
    {
      "id": "literal-logico",
      "nome": "VERDADEIRO / FALSO",
      "categoria": "literais",
      "tipo": "literal",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "verdadeiro",
          "papel": "literal",
          "aliases": []
        },
        {
          "token": "falso",
          "papel": "literal",
          "aliases": []
        }
      ],
      "sintaxe": "verdadeiro     falso",
      "resumo": "Os dois \xFAnicos valores do tipo l\xF3gico.",
      "descricao": "\`verdadeiro\` e \`falso\` s\xE3o os valores poss\xEDveis de uma condi\xE7\xE3o. Podem ser guardados em vari\xE1veis l\xF3gicas ou usados em express\xF5es com \`e\`, \`ou\` e \`nao\`.",
      "funcionalidades": [
        "Inicializam vari\xE1veis l\xF3gicas: \`logico ligado <- falso\`.",
        "Podem ser a condi\xE7\xE3o de uma repeti\xE7\xE3o (\`enquanto verdadeiro\`), caso em que o COMPO interrompe a execu\xE7\xE3o ao atingir o limite de itera\xE7\xF5es."
      ],
      "exemplo": {
        "codigo": "logico ligado <- falso\\nescreva ligado\\nligado <- verdadeiro\\nescreva ligado",
        "explicacao": "Mostra falso; depois a vari\xE1vel recebe verdadeiro e o programa mostra verdadeiro."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O valor l\xF3gico \xE9 usado diretamente na express\xE3o.",
      "conceito": "Valores l\xF3gicos (booleanos).",
      "errosComuns": [
        {
          "erro": "Escrever \\"verdadeiro\\" entre aspas.",
          "tipoErro": "semantico",
          "dica": "Entre aspas \xE9 um texto, n\xE3o um valor l\xF3gico. Escreva sem aspas."
        },
        {
          "erro": "Escrever \`V\` ou \`F\`, \`true\` ou \`false\`.",
          "tipoErro": "semantico",
          "dica": "No COMPO, os valores s\xE3o \`verdadeiro\` e \`falso\`."
        }
      ],
      "equivalentes": {
        "c": "true   false",
        "pascal": "true   false"
      },
      "relacionados": [
        "logico",
        "nao"
      ],
      "snippets": []
    },
    {
      "id": "soma",
      "nome": "SOMA (+)",
      "categoria": "operadores-aritmeticos",
      "tipo": "operador",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "+",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a + b",
      "resumo": "Soma n\xFAmeros ou junta (concatena) dois textos.",
      "descricao": "Com n\xFAmeros, calcula a soma. Com textos, junta um depois do outro. Misturar texto com n\xFAmero n\xE3o \xE9 permitido: converta com \`como_texto\` ou separe os itens com v\xEDrgula em \`escreva\`.",
      "funcionalidades": [
        "inteiro + inteiro resulta em inteiro.",
        "Se qualquer lado for real, o resultado \xE9 real.",
        "texto + texto (ou caractere) resulta em texto (concatena\xE7\xE3o)."
      ],
      "exemplo": {
        "codigo": "escreva 2 + 3\\nescreva \\"Ol\xE1, \\" + \\"Ana\\"",
        "explicacao": "Mostra 5 e, em seguida, Ol\xE1, Ana."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois operandos s\xE3o avaliados e combinados conforme o tipo.",
      "conceito": "Operadores aritm\xE9ticos e concatena\xE7\xE3o.",
      "errosComuns": [
        {
          "erro": "Somar texto com n\xFAmero: \`\\"Total: \\" + 10\`.",
          "tipoErro": "semantico",
          "dica": "Use \`como_texto(10)\` ou separe com v\xEDrgula: \`escreva \\"Total: \\", 10\`."
        },
        {
          "erro": "Somar valores lidos como texto, esperando um n\xFAmero.",
          "tipoErro": "conceitual",
          "dica": "\\"2\\" + \\"3\\" junta os textos (\\"23\\"). Para somar, leia em vari\xE1veis \`inteiro\` ou \`real\`."
        }
      ],
      "equivalentes": {
        "c": "a + b",
        "pascal": "a + b"
      },
      "relacionados": [
        "subtracao",
        "como-texto",
        "escreva"
      ],
      "snippets": []
    },
    {
      "id": "subtracao",
      "nome": "SUBTRA\xC7\xC3O (-)",
      "categoria": "operadores-aritmeticos",
      "tipo": "operador",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "-",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a - b\\n-a",
      "resumo": "Subtrai n\xFAmeros ou inverte o sinal de um valor.",
      "descricao": "Com dois operandos, calcula a diferen\xE7a. Com um s\xF3 operando \xE0 frente (\`-x\`), inverte o sinal. Opera apenas com n\xFAmeros.",
      "funcionalidades": [
        "inteiro - inteiro resulta em inteiro; com real, o resultado \xE9 real.",
        "O sinal negativo (\`-x\`) tem prioridade menor que \`^\`: \`-2 ^ 2\` vale -4."
      ],
      "exemplo": {
        "codigo": "inteiro saldo <- 100\\nsaldo <- saldo - 30\\nescreva saldo",
        "explicacao": "O saldo passa de 100 para 70."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O segundo operando \xE9 subtra\xEDdo do primeiro.",
      "conceito": "Operadores aritm\xE9ticos.",
      "errosComuns": [
        {
          "erro": "Inverter a ordem dos operandos (\`b - a\` em vez de \`a - b\`).",
          "tipoErro": "logico",
          "dica": "Subtra\xE7\xE3o n\xE3o \xE9 comutativa: a ordem muda o resultado."
        },
        {
          "erro": "Subtrair texto de n\xFAmero.",
          "tipoErro": "semantico",
          "dica": "A subtra\xE7\xE3o s\xF3 existe entre n\xFAmeros."
        }
      ],
      "equivalentes": {
        "c": "a - b",
        "pascal": "a - b"
      },
      "relacionados": [
        "soma",
        "multiplicacao"
      ],
      "snippets": []
    },
    {
      "id": "multiplicacao",
      "nome": "MULTIPLICA\xC7\xC3O (*)",
      "categoria": "operadores-aritmeticos",
      "tipo": "operador",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "*",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a * b",
      "resumo": "Multiplica dois n\xFAmeros.",
      "descricao": "Calcula o produto. O s\xEDmbolo \`*\` \xE9 obrigat\xF3rio: \`2x\` ou \`2(x+1)\` n\xE3o significam multiplica\xE7\xE3o.",
      "funcionalidades": [
        "inteiro * inteiro resulta em inteiro; com real, o resultado \xE9 real.",
        "Tem prioridade sobre \`+\` e \`-\`."
      ],
      "exemplo": {
        "codigo": "real base <- 4\\nreal altura <- 2.5\\nescreva base * altura",
        "explicacao": "Calcula a \xE1rea de um ret\xE2ngulo: 10."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois operandos s\xE3o multiplicados.",
      "conceito": "Operadores aritm\xE9ticos e preced\xEAncia.",
      "errosComuns": [
        {
          "erro": "Omitir o \`*\`: \`2 (x + 1)\` ou \`2x\`.",
          "tipoErro": "sintaxe",
          "dica": "Multiplica\xE7\xE3o sempre usa \`*\`: \`2 * (x + 1)\`."
        },
        {
          "erro": "Esquecer a preced\xEAncia: \`2 + 3 * 4\` resulta em 14, n\xE3o 20.",
          "tipoErro": "logico",
          "dica": "Use par\xEAnteses para a ordem desejada: \`(2 + 3) * 4\`."
        }
      ],
      "equivalentes": {
        "c": "a * b",
        "pascal": "a * b"
      },
      "relacionados": [
        "divisao",
        "soma",
        "parenteses"
      ],
      "snippets": []
    },
    {
      "id": "divisao",
      "nome": "DIVIS\xC3O (/)",
      "categoria": "operadores-aritmeticos",
      "tipo": "operador",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "/",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a / b",
      "resumo": "Divide dois n\xFAmeros e sempre resulta em um n\xFAmero real.",
      "descricao": "Calcula o quociente com casas decimais: \`7 / 2\` vale 3.5 e \`6 / 3\` vale 2.0. Para obter apenas a parte inteira da divis\xE3o, use \`div\`. Dividir por zero gera um erro de execu\xE7\xE3o explicativo.",
      "funcionalidades": [
        "O resultado \xE9 sempre real, mesmo entre inteiros.",
        "Para quociente inteiro, use \`div\`; para o resto, \`%\`.",
        "Divis\xE3o por zero interrompe a execu\xE7\xE3o com mensagem did\xE1tica."
      ],
      "exemplo": {
        "codigo": "real media\\nmedia <- (7 + 8) / 2\\nescreva media",
        "explicacao": "Calcula a m\xE9dia de duas notas: 7.5."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O primeiro operando \xE9 dividido pelo segundo.",
      "conceito": "Operadores aritm\xE9ticos e divis\xE3o real.",
      "errosComuns": [
        {
          "erro": "Guardar o resultado de \`/\` em uma vari\xE1vel inteira.",
          "tipoErro": "semantico",
          "dica": "\`/\` produz real. Use \`div\`, \`trunca\` ou \`arredonda\` para obter um inteiro."
        },
        {
          "erro": "Esquecer os par\xEAnteses na m\xE9dia: \`7 + 8 / 2\`.",
          "tipoErro": "logico",
          "dica": "A divis\xE3o acontece antes da soma. Escreva \`(7 + 8) / 2\`."
        },
        {
          "erro": "Dividir por uma vari\xE1vel que pode valer zero.",
          "tipoErro": "estrategia",
          "dica": "Teste o divisor com \`se\` antes de dividir."
        }
      ],
      "equivalentes": {
        "c": "a / (double) b",
        "pascal": "a / b"
      },
      "relacionados": [
        "divisao-inteira",
        "resto",
        "trunca"
      ],
      "snippets": []
    },
    {
      "id": "resto",
      "nome": "RESTO (%)",
      "categoria": "operadores-aritmeticos",
      "tipo": "operador",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "%",
          "papel": "operador",
          "aliases": [
            "mod"
          ]
        }
      ],
      "sintaxe": "a % b\\na mod b",
      "resumo": "Resto da divis\xE3o entre dois inteiros.",
      "descricao": "Devolve o que sobra da divis\xE3o inteira: \`7 % 2\` vale 1. \xC9 a principal ferramenta para testar se um n\xFAmero \xE9 par (\`n % 2 = 0\`), m\xFAltiplo de outro ou para extrair d\xEDgitos. \`mod\` \xE9 um sin\xF4nimo.",
      "funcionalidades": [
        "Exige operandos inteiros e resulta em inteiro.",
        "\`n % 2 = 0\` indica n\xFAmero par; \`n % 2 = 1\` indica \xEDmpar (para n positivo).",
        "\`a % b = 0\` indica que a \xE9 divis\xEDvel por b."
      ],
      "exemplo": {
        "codigo": "inteiro numero <- 14\\nescreva numero % 2\\nescreva 7 % 2",
        "explicacao": "14 dividido por 2 deixa resto 0 (par); 7 dividido por 2 deixa resto 1 (\xEDmpar)."
      },
      "exemplosExtras": [],
      "oQueAcontece": "A divis\xE3o inteira \xE9 feita e apenas o resto \xE9 devolvido.",
      "conceito": "Divisibilidade e resto.",
      "errosComuns": [
        {
          "erro": "Usar \`%\` com n\xFAmeros reais.",
          "tipoErro": "semantico",
          "dica": "O resto s\xF3 existe entre inteiros."
        },
        {
          "erro": "Confundir \`%\` com porcentagem.",
          "tipoErro": "conceitual",
          "dica": "\`%\` \xE9 resto. Para 10% de x, calcule \`x * 0.10\`."
        },
        {
          "erro": "Usar \`%\` com divisor zero.",
          "tipoErro": "estrategia",
          "dica": "Sem divis\xE3o por zero: teste o divisor antes."
        }
      ],
      "equivalentes": {
        "c": "a % b",
        "pascal": "a mod b"
      },
      "relacionados": [
        "divisao-inteira",
        "divisao",
        "igual"
      ],
      "snippets": []
    },
    {
      "id": "potencia",
      "nome": "POT\xCANCIA (^)",
      "categoria": "operadores-aritmeticos",
      "tipo": "operador",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "^",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "base ^ expoente",
      "resumo": "Eleva um n\xFAmero a uma pot\xEAncia.",
      "descricao": "Calcula \`base\` multiplicada por ela mesma \`expoente\` vezes: \`2 ^ 3\` vale 8. \xC9 o operador de maior prioridade entre os aritm\xE9ticos e se associa da direita para a esquerda (\`2 ^ 3 ^ 2\` \xE9 \`2 ^ 9\`). Para raiz quadrada, use a fun\xE7\xE3o \`raiz\`.",
      "funcionalidades": [
        "inteiro ^ inteiro resulta em inteiro; nesse caso, um expoente negativo \xE9 erro de execu\xE7\xE3o (para obter 0.5 escreva \`2.0 ^ -1\`).",
        "Se a base ou o expoente for real, o resultado \xE9 real (\`2 ^ 0.5\`, \`2.5 ^ 2\`).",
        "\`x ^ 2\` calcula o quadrado de x."
      ],
      "exemplo": {
        "codigo": "real lado <- 3\\nescreva lado ^ 2",
        "explicacao": "Calcula a \xE1rea de um quadrado de lado 3: 9."
      },
      "exemplosExtras": [],
      "oQueAcontece": "A base \xE9 elevada ao expoente.",
      "conceito": "Operadores aritm\xE9ticos e preced\xEAncia.",
      "errosComuns": [
        {
          "erro": "Escrever \`2 ** 3\` como em outras linguagens.",
          "tipoErro": "sintaxe",
          "dica": "No COMPO, a pot\xEAncia usa um \xFAnico \`^\`: \`2 ^ 3\`."
        },
        {
          "erro": "Esperar \`-2 ^ 2\` igual a 4.",
          "tipoErro": "logico",
          "dica": "A pot\xEAncia acontece antes do sinal: o resultado \xE9 -4. Use \`(-2) ^ 2\` para 4."
        }
      ],
      "equivalentes": {
        "c": "pow(base, expoente)   // #include <math.h>",
        "pascal": "power(base, expoente)   // unit Math"
      },
      "relacionados": [
        "multiplicacao",
        "raiz"
      ],
      "snippets": []
    },
    {
      "id": "divisao-inteira",
      "nome": "DIVIS\xC3O INTEIRA (DIV)",
      "categoria": "operadores-aritmeticos",
      "tipo": "operador",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "div",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a div b",
      "resumo": "Quociente inteiro da divis\xE3o: descarta a parte decimal.",
      "descricao": "Divide dois inteiros e devolve s\xF3 a parte inteira do resultado: \`7 div 2\` vale 3. Junto com \`%\` (resto), permite decompor n\xFAmeros e resolver problemas como converter minutos em horas e minutos.",
      "funcionalidades": [
        "Exige operandos inteiros e resulta em inteiro.",
        "\`a div b\` e \`a % b\` juntos reconstroem a: \`a = (a div b) * b + a % b\`."
      ],
      "exemplo": {
        "codigo": "inteiro minutos <- 135\\nescreva minutos div 60, \\"h \\", minutos % 60, \\"min\\"",
        "explicacao": "135 minutos s\xE3o 2h 15min."
      },
      "exemplosExtras": [],
      "oQueAcontece": "A divis\xE3o \xE9 calculada e apenas a parte inteira \xE9 mantida.",
      "conceito": "Divis\xE3o inteira e decomposi\xE7\xE3o de valores.",
      "errosComuns": [
        {
          "erro": "Usar \`div\` com n\xFAmeros reais.",
          "tipoErro": "semantico",
          "dica": "\`div\` s\xF3 aceita inteiros. Para reais, use \`/\` e depois \`trunca\`."
        },
        {
          "erro": "Usar \`/\` achando que o resultado ser\xE1 inteiro.",
          "tipoErro": "conceitual",
          "dica": "\`/\` resulta em real. Para o quociente inteiro, use \`div\`."
        }
      ],
      "equivalentes": {
        "c": "a / b   // entre dois int",
        "pascal": "a div b"
      },
      "relacionados": [
        "resto",
        "divisao"
      ],
      "snippets": []
    },
    {
      "id": "igual",
      "nome": "IGUAL (=)",
      "categoria": "operadores-relacionais",
      "tipo": "operador",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "=",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a = b",
      "resumo": "Verdadeiro quando os dois valores s\xE3o iguais.",
      "descricao": "Compara dois valores e resulta em \`verdadeiro\` ou \`falso\`. Os valores devem ter tipos compat\xEDveis. Um \xFAnico \`=\` compara; para guardar um valor, use a seta \`<-\`.",
      "funcionalidades": [
        "Compara n\xFAmeros, textos, caracteres e valores l\xF3gicos.",
        "Textos s\xE3o comparados letra a letra, diferenciando mai\xFAsculas de min\xFAsculas."
      ],
      "exemplo": {
        "codigo": "inteiro numero <- 10\\nescreva numero = 10\\nescreva numero = 7",
        "explicacao": "Mostra verdadeiro e depois falso."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois lados s\xE3o avaliados e comparados; o resultado \xE9 um valor l\xF3gico.",
      "conceito": "Operadores relacionais.",
      "errosComuns": [
        {
          "erro": "Usar \`==\` como em C ou Python.",
          "tipoErro": "sintaxe",
          "dica": "No COMPO, a igualdade \xE9 um \xFAnico \`=\`."
        },
        {
          "erro": "Usar \`=\` para guardar um valor.",
          "tipoErro": "sintaxe",
          "dica": "Para guardar, use a seta: \`x <- 5\`."
        },
        {
          "erro": "Comparar texto com n\xFAmero: \`nome = 5\`.",
          "tipoErro": "semantico",
          "dica": "S\xF3 \xE9 poss\xEDvel comparar valores de tipos compat\xEDveis."
        }
      ],
      "equivalentes": {
        "c": "a == b",
        "pascal": "a = b"
      },
      "relacionados": [
        "diferente",
        "atribuicao",
        "se"
      ],
      "snippets": []
    },
    {
      "id": "diferente",
      "nome": "DIFERENTE (!=)",
      "categoria": "operadores-relacionais",
      "tipo": "operador",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "!=",
          "papel": "operador",
          "aliases": [
            "<>"
          ]
        }
      ],
      "sintaxe": "a != b\\na <> b",
      "resumo": "Verdadeiro quando os dois valores s\xE3o diferentes.",
      "descricao": "\xC9 o oposto de \`=\`. Muito usado para sair de repeti\xE7\xF5es (\`enquanto resposta != 0\`) e para verificar valores indesejados. \`<>\` \xE9 um sin\xF4nimo.",
      "funcionalidades": [
        "Compara n\xFAmeros, textos, caracteres e valores l\xF3gicos.",
        "\`a != b\` \xE9 equivalente a \`nao (a = b)\`."
      ],
      "exemplo": {
        "codigo": "inteiro n\\nleia n\\nescreva n != 0",
        "explicacao": "Mostra verdadeiro para qualquer valor digitado diferente de 0, e falso se o usu\xE1rio digitar 0."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois lados s\xE3o comparados; o resultado \xE9 verdadeiro se forem diferentes.",
      "conceito": "Operadores relacionais.",
      "errosComuns": [
        {
          "erro": "Escrever \`=!\` ou \`\u2260\`.",
          "tipoErro": "sintaxe",
          "dica": "O s\xEDmbolo \xE9 \`!=\` (exclama\xE7\xE3o primeiro) ou \`<>\`."
        }
      ],
      "equivalentes": {
        "c": "a != b",
        "pascal": "a <> b"
      },
      "relacionados": [
        "igual",
        "nao"
      ],
      "snippets": []
    },
    {
      "id": "menor",
      "nome": "MENOR (<)",
      "categoria": "operadores-relacionais",
      "tipo": "operador",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "<",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a < b",
      "resumo": "Verdadeiro quando a \xE9 estritamente menor que b.",
      "descricao": "Compara dois valores. Com valores iguais, o resultado \xE9 falso: \`5 < 5\` \xE9 falso. Para incluir a igualdade, use \`<=\`.",
      "funcionalidades": [
        "Compara n\xFAmeros; textos e caracteres s\xE3o comparados em ordem alfab\xE9tica.",
        "N\xE3o encadeia: \`a < b < c\` \xE9 erro. Escreva \`a < b e b < c\`."
      ],
      "exemplo": {
        "codigo": "real nota <- 5.5\\nse nota < 6 entao\\n    escreva \\"Abaixo da m\xE9dia\\"\\nfimse",
        "explicacao": "5.5 \xE9 menor que 6, logo a mensagem \xE9 exibida."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois lados s\xE3o avaliados e comparados.",
      "conceito": "Operadores relacionais.",
      "errosComuns": [
        {
          "erro": "Usar \`<\` quando o limite tamb\xE9m deve valer.",
          "tipoErro": "logico",
          "dica": "Teste o valor do limite: se ele deve ser aceito, use \`<=\`."
        },
        {
          "erro": "Encadear compara\xE7\xF5es: \`0 < x < 10\`.",
          "tipoErro": "sintaxe",
          "dica": "Escreva \`x > 0 e x < 10\`."
        }
      ],
      "equivalentes": {
        "c": "a < b",
        "pascal": "a < b"
      },
      "relacionados": [
        "menor-igual",
        "maior",
        "e"
      ],
      "snippets": []
    },
    {
      "id": "maior",
      "nome": "MAIOR (>)",
      "categoria": "operadores-relacionais",
      "tipo": "operador",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": ">",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a > b",
      "resumo": "Verdadeiro quando a \xE9 estritamente maior que b.",
      "descricao": "Compara dois valores. Com valores iguais, o resultado \xE9 falso: \`18 > 18\` \xE9 falso. Para incluir a igualdade, use \`>=\`.",
      "funcionalidades": [
        "Compara n\xFAmeros; textos e caracteres seguem a ordem alfab\xE9tica.",
        "\xDAtil para encontrar o maior valor de um conjunto."
      ],
      "exemplo": {
        "codigo": "inteiro a <- 8\\ninteiro b <- 5\\nse a > b entao\\n    escreva \\"a \xE9 maior\\"\\nfimse",
        "explicacao": "8 \xE9 maior que 5, logo a mensagem \xE9 exibida."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois lados s\xE3o avaliados e comparados.",
      "conceito": "Operadores relacionais.",
      "errosComuns": [
        {
          "erro": "Usar \`>\` quando o limite tamb\xE9m deve valer: \`idade > 18\` deixa de fora quem tem 18 anos.",
          "tipoErro": "logico",
          "dica": "O que acontece quando idade vale exatamente 18? Se a resposta deve ser verdadeiro, use \`>=\`."
        },
        {
          "erro": "Comparar na ordem errada (\`b > a\` em vez de \`a > b\`).",
          "tipoErro": "logico",
          "dica": "Leia a condi\xE7\xE3o em voz alta e confira se ela diz o que o problema pede."
        }
      ],
      "equivalentes": {
        "c": "a > b",
        "pascal": "a > b"
      },
      "relacionados": [
        "maior-igual",
        "menor"
      ],
      "snippets": []
    },
    {
      "id": "menor-igual",
      "nome": "MENOR OU IGUAL (<=)",
      "categoria": "operadores-relacionais",
      "tipo": "operador",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "<=",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a <= b",
      "resumo": "Verdadeiro quando a \xE9 menor ou igual a b.",
      "descricao": "Como \`<\`, mas tamb\xE9m aceita a igualdade: \`5 <= 5\` \xE9 verdadeiro. \xC9 a escolha comum para limites superiores inclu\xEDdos, como em \`contador <= 10\`.",
      "funcionalidades": [
        "Compara n\xFAmeros; textos e caracteres seguem a ordem alfab\xE9tica.",
        "Frequente em condi\xE7\xF5es de repeti\xE7\xE3o com contador."
      ],
      "exemplo": {
        "codigo": "inteiro n <- 5\\nescreva n <= 5\\nescreva n <= 4",
        "explicacao": "Mostra verdadeiro (5 \xE9 igual a 5) e depois falso (5 n\xE3o \xE9 menor nem igual a 4)."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois lados s\xE3o comparados; o resultado \xE9 verdadeiro se o primeiro for menor ou igual ao segundo.",
      "conceito": "Operadores relacionais e limites inclu\xEDdos.",
      "errosComuns": [
        {
          "erro": "Escrever \`=<\`.",
          "tipoErro": "sintaxe",
          "dica": "O s\xEDmbolo \xE9 \`<=\`: o \`<\` vem primeiro."
        },
        {
          "erro": "Usar \`<=\` quando a repeti\xE7\xE3o deveria parar antes (um passo a mais).",
          "tipoErro": "logico",
          "dica": "Teste o \xFAltimo valor: ele deve ou n\xE3o ser processado?"
        }
      ],
      "equivalentes": {
        "c": "a <= b",
        "pascal": "a <= b"
      },
      "relacionados": [
        "menor",
        "maior-igual"
      ],
      "snippets": []
    },
    {
      "id": "maior-igual",
      "nome": "MAIOR OU IGUAL (>=)",
      "categoria": "operadores-relacionais",
      "tipo": "operador",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": ">=",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "a >= b",
      "resumo": "Verdadeiro quando a \xE9 maior ou igual a b.",
      "descricao": "Como \`>\`, mas tamb\xE9m aceita a igualdade: \`18 >= 18\` \xE9 verdadeiro. \xC9 o operador correto para regras do tipo \\"a partir de\\", \\"no m\xEDnimo\\" e \\"pelo menos\\".",
      "funcionalidades": [
        "Compara n\xFAmeros; textos e caracteres seguem a ordem alfab\xE9tica.",
        "Ideal para limites m\xEDnimos inclu\xEDdos, como a maioridade (\`idade >= 18\`)."
      ],
      "exemplo": {
        "codigo": "real media <- 7\\nse media >= 7 entao\\n    escreva \\"Aprovado\\"\\nfimse",
        "explicacao": "Uma m\xE9dia exatamente igual a 7 \xE9 aprovada."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois lados s\xE3o comparados; o resultado \xE9 verdadeiro se o primeiro for maior ou igual ao segundo.",
      "conceito": "Operadores relacionais e valores-limite.",
      "errosComuns": [
        {
          "erro": "Escrever \`=>\`.",
          "tipoErro": "sintaxe",
          "dica": "O s\xEDmbolo \xE9 \`>=\`: o \`>\` vem primeiro."
        },
        {
          "erro": "Usar \`>\` onde o problema diz \\"a partir de\\".",
          "tipoErro": "logico",
          "dica": "Teste o caso do limite exato: ele deve ser aceito?"
        }
      ],
      "equivalentes": {
        "c": "a >= b",
        "pascal": "a >= b"
      },
      "relacionados": [
        "maior",
        "menor-igual"
      ],
      "snippets": []
    },
    {
      "id": "e",
      "nome": "E",
      "categoria": "operadores-logicos",
      "tipo": "operador",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "e",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "condicao1 e condicao2",
      "resumo": "Verdadeiro somente quando as duas condi\xE7\xF5es s\xE3o verdadeiras.",
      "descricao": "Combina duas condi\xE7\xF5es exigindo que ambas se cumpram. Tabela-verdade: V e V = V; V e F = F; F e V = F; F e F = F. Tem prioridade sobre \`ou\`.",
      "funcionalidades": [
        "Expressa faixas de valores: \`idade >= 18 e idade <= 65\`.",
        "Cada lado precisa ser uma condi\xE7\xE3o completa."
      ],
      "exemplo": {
        "codigo": "inteiro idade <- 30\\nse idade >= 18 e idade <= 65 entao\\n    escreva \\"Faixa produtiva\\"\\nfimse",
        "explicacao": "S\xF3 entra no bloco quem atende \xE0s duas condi\xE7\xF5es ao mesmo tempo."
      },
      "exemplosExtras": [],
      "oQueAcontece": "As duas condi\xE7\xF5es s\xE3o avaliadas; o resultado \xE9 verdadeiro apenas se ambas forem.",
      "conceito": "L\xF3gica booleana: conjun\xE7\xE3o.",
      "errosComuns": [
        {
          "erro": "Escrever \`idade >= 18 e <= 65\`, omitindo a vari\xE1vel.",
          "tipoErro": "sintaxe",
          "dica": "Cada lado do \`e\` \xE9 uma condi\xE7\xE3o completa: \`idade >= 18 e idade <= 65\`."
        },
        {
          "erro": "Usar \`e\` quando o problema pede \`ou\` (ou vice-versa).",
          "tipoErro": "logico",
          "dica": "Pergunte: as duas coisas precisam acontecer juntas (\`e\`) ou basta uma delas (\`ou\`)?"
        }
      ],
      "equivalentes": {
        "c": "a && b",
        "pascal": "a and b"
      },
      "relacionados": [
        "ou",
        "nao",
        "se"
      ],
      "snippets": []
    },
    {
      "id": "ou",
      "nome": "OU",
      "categoria": "operadores-logicos",
      "tipo": "operador",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "ou",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "condicao1 ou condicao2",
      "resumo": "Verdadeiro quando pelo menos uma das condi\xE7\xF5es \xE9 verdadeira.",
      "descricao": "Combina duas condi\xE7\xF5es exigindo que ao menos uma se cumpra. Tabela-verdade: V ou V = V; V ou F = V; F ou V = V; F ou F = F.",
      "funcionalidades": [
        "Expressa alternativas: \`opcao = 1 ou opcao = 2\`.",
        "Expressa valores fora de uma faixa: \`idade < 18 ou idade > 65\`."
      ],
      "exemplo": {
        "codigo": "inteiro idade <- 70\\nse idade < 18 ou idade > 65 entao\\n    escreva \\"Fora da faixa produtiva\\"\\nfimse",
        "explicacao": "Basta uma das duas condi\xE7\xF5es ser verdadeira."
      },
      "exemplosExtras": [],
      "oQueAcontece": "As condi\xE7\xF5es s\xE3o avaliadas; o resultado \xE9 verdadeiro se pelo menos uma for.",
      "conceito": "L\xF3gica booleana: disjun\xE7\xE3o.",
      "errosComuns": [
        {
          "erro": "Escrever \`opcao = 1 ou 2\`.",
          "tipoErro": "sintaxe",
          "dica": "Cada lado do \`ou\` \xE9 uma condi\xE7\xE3o completa: \`opcao = 1 ou opcao = 2\`."
        },
        {
          "erro": "Usar \`ou\` para uma faixa: \`x >= 0 ou x <= 10\` (sempre verdadeiro).",
          "tipoErro": "logico",
          "dica": "Para estar dentro da faixa, as duas condi\xE7\xF5es valem juntas: use \`e\`."
        }
      ],
      "equivalentes": {
        "c": "a || b",
        "pascal": "a or b"
      },
      "relacionados": [
        "e",
        "nao"
      ],
      "snippets": []
    },
    {
      "id": "nao",
      "nome": "NAO",
      "categoria": "operadores-logicos",
      "tipo": "operador",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "nao",
          "papel": "operador",
          "aliases": []
        }
      ],
      "sintaxe": "nao condicao",
      "resumo": "Inverte um valor l\xF3gico: verdadeiro vira falso e vice-versa.",
      "descricao": "Nega a condi\xE7\xE3o que vem depois dele. Tabela-verdade: nao V = F; nao F = V. No COMPO, \`nao\` vale para a compara\xE7\xE3o inteira: \`nao a > b\` equivale a \`nao (a > b)\`.",
      "funcionalidades": [
        "Inverte vari\xE1veis l\xF3gicas: \`nao ligado\`.",
        "Inverte compara\xE7\xF5es inteiras: \`nao idade >= 18\` equivale a \`idade < 18\`."
      ],
      "exemplo": {
        "codigo": "logico chovendo <- falso\\nse nao chovendo entao\\n    escreva \\"Vamos ao parque!\\"\\nfimse",
        "explicacao": "N\xE3o est\xE1 chovendo, ent\xE3o \`nao chovendo\` \xE9 verdadeiro."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O valor l\xF3gico seguinte \xE9 avaliado e depois invertido.",
      "conceito": "L\xF3gica booleana: nega\xE7\xE3o.",
      "errosComuns": [
        {
          "erro": "Aplicar \`nao\` a um n\xFAmero: \`nao idade\`.",
          "tipoErro": "semantico",
          "dica": "\`nao\` s\xF3 inverte valores l\xF3gicos. Compare antes: \`nao idade >= 18\`."
        },
        {
          "erro": "Negar uma condi\xE7\xE3o composta sem par\xEAnteses, como em \`nao a e b\`.",
          "tipoErro": "logico",
          "dica": "\`nao\` vale s\xF3 para \`a\`. Para negar o conjunto, escreva \`nao (a e b)\`."
        }
      ],
      "equivalentes": {
        "c": "!condicao",
        "pascal": "not condicao"
      },
      "relacionados": [
        "e",
        "ou",
        "logico"
      ],
      "snippets": []
    },
    {
      "id": "parenteses",
      "nome": "PAR\xCANTESES ( )",
      "categoria": "delimitadores",
      "tipo": "delimitador",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": "(",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": ")",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "(expressao)\\nnome(argumento1, argumento2)",
      "resumo": "Agrupam express\xF5es e delimitam os argumentos de fun\xE7\xF5es.",
      "descricao": "Par\xEAnteses t\xEAm sempre a maior prioridade: o que est\xE1 dentro \xE9 calculado primeiro. Tamb\xE9m envolvem os argumentos na chamada de fun\xE7\xF5es e os par\xE2metros na defini\xE7\xE3o delas.",
      "funcionalidades": [
        "Mudam a ordem de c\xE1lculo: \`(2 + 3) * 4\` vale 20.",
        "Deixam a inten\xE7\xE3o clara mesmo quando n\xE3o s\xE3o obrigat\xF3rios.",
        "Envolvem argumentos: \`raiz(16)\`."
      ],
      "exemplo": {
        "codigo": "real n1 <- 7\\nreal n2 <- 8\\nescreva (n1 + n2) / 2",
        "explicacao": "Sem os par\xEAnteses, s\xF3 \`n2\` seria dividido por 2."
      },
      "exemplosExtras": [],
      "oQueAcontece": "A express\xE3o entre par\xEAnteses \xE9 avaliada primeiro.",
      "conceito": "Preced\xEAncia de operadores.",
      "errosComuns": [
        {
          "erro": "Abrir um par\xEAntese e esquecer de fechar (ou o contr\xE1rio).",
          "tipoErro": "sintaxe",
          "dica": "Conte: cada \`(\` precisa de um \`)\` correspondente."
        },
        {
          "erro": "Esquecer par\xEAnteses em uma m\xE9dia: \`a + b / 2\`.",
          "tipoErro": "logico",
          "dica": "A divis\xE3o acontece antes da soma. Use \`(a + b) / 2\`."
        }
      ],
      "equivalentes": {
        "c": "(a + b) * c",
        "pascal": "(a + b) * c"
      },
      "relacionados": [
        "multiplicacao",
        "chamada-subprograma",
        "virgula"
      ],
      "snippets": []
    },
    {
      "id": "virgula",
      "nome": "V\xCDRGULA ( , )",
      "categoria": "delimitadores",
      "tipo": "delimitador",
      "nivel": 1,
      "nivelNome": "Aprendiz",
      "status": "mvp",
      "tokens": [
        {
          "token": ",",
          "papel": "delimitador",
          "aliases": []
        }
      ],
      "sintaxe": "item1, item2, item3",
      "resumo": "Separa itens em listas: vari\xE1veis, valores, argumentos e par\xE2metros.",
      "descricao": "A v\xEDrgula separa elementos de uma lista. Ela n\xE3o \xE9 separador decimal: em \`3,5\` a v\xEDrgula separaria dois itens (3 e 5); para o n\xFAmero, use \`3.5\`.",
      "funcionalidades": [
        "Declara v\xE1rias vari\xE1veis: \`inteiro a, b, c\`.",
        "Separa itens de \`escreva\` e de \`leia\`.",
        "Separa argumentos e par\xE2metros de fun\xE7\xF5es."
      ],
      "exemplo": {
        "codigo": "inteiro a, b\\nleia a, b\\nescreva a, \\" mais \\", b, \\" = \\", a + b",
        "explicacao": "L\xEA dois n\xFAmeros e mostra a soma em uma s\xF3 linha."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os itens s\xE3o tratados um a um, na ordem.",
      "conceito": "Listas e separadores.",
      "errosComuns": [
        {
          "erro": "Usar a v\xEDrgula como separador decimal no c\xF3digo.",
          "tipoErro": "sintaxe",
          "dica": "Escreva \`3.5\`, n\xE3o \`3,5\`."
        },
        {
          "erro": "Esquecer a v\xEDrgula entre itens de um \`escreva\`.",
          "tipoErro": "sintaxe",
          "dica": "Cada item \xE9 separado do pr\xF3ximo por uma v\xEDrgula."
        }
      ],
      "equivalentes": {
        "c": "int a, b;\\nprintf(\\"%d %d\\", a, b);",
        "pascal": "var a, b: integer;\\nwriteln(a, b);"
      },
      "relacionados": [
        "escreva",
        "leia",
        "declaracao-variavel"
      ],
      "snippets": []
    },
    {
      "id": "se",
      "nome": "SE",
      "categoria": "condicionais",
      "tipo": "comando",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "se",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "entao",
          "papel": "intermediario",
          "aliases": []
        },
        {
          "token": "senao",
          "papel": "intermediario",
          "aliases": []
        },
        {
          "token": "fimse",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "se condicao entao\\n    comandos\\nfimse\\n\\nse condicao entao\\n    comandos_se_verdadeiro\\nsenao\\n    comandos_se_falso\\nfimse",
      "resumo": "Permite que o algoritmo tome uma decis\xE3o: executa comandos apenas quando uma condi\xE7\xE3o \xE9 verdadeira.",
      "descricao": "O computador avalia a condi\xE7\xE3o, que resulta em verdadeiro ou falso. Se for verdadeira, executa o bloco entre \`entao\` e \`fimse\` (ou \`senao\`). Se for falsa, pula esse bloco e executa o bloco do \`senao\`, caso exista. Para escolher entre mais de dois caminhos, coloque outro \`se\` dentro do \`senao\` (cada \`se\` tem o seu pr\xF3prio \`fimse\`).",
      "funcionalidades": [
        "Executa um bloco somente quando a condi\xE7\xE3o \xE9 verdadeira.",
        "\`senao\` define o caminho alternativo, executado quando a condi\xE7\xE3o \xE9 falsa.",
        "Blocos podem conter outros \`se\` (aninhamento) para decis\xF5es em v\xE1rios n\xEDveis.",
        "A condi\xE7\xE3o precisa resultar em valor l\xF3gico: n\xFAmeros sozinhos n\xE3o valem (zero n\xE3o \xE9 falso)."
      ],
      "exemplo": {
        "codigo": "inteiro idade\\nleia idade\\nse idade >= 18 entao\\n    escreva \\"Maior de idade\\"\\nsenao\\n    escreva \\"Menor de idade\\"\\nfimse",
        "explicacao": "Com 18 ou mais, mostra \\"Maior de idade\\"; caso contr\xE1rio, mostra \\"Menor de idade\\"."
      },
      "exemplosExtras": [
        {
          "titulo": "Decis\xE3o em v\xE1rios n\xEDveis (aninhamento)",
          "codigo": "real nota\\nleia nota\\nse nota >= 7 entao\\n    escreva \\"Aprovado\\"\\nsenao\\n    se nota >= 5 entao\\n        escreva \\"Recupera\xE7\xE3o\\"\\n    senao\\n        escreva \\"Reprovado\\"\\n    fimse\\nfimse",
          "explicacao": "O segundo \`se\` s\xF3 \xE9 avaliado quando o primeiro falha."
        }
      ],
      "oQueAcontece": "A condi\xE7\xE3o \xE9 avaliada. Se verdadeira, os comandos do bloco s\xE3o executados e o \`senao\` \xE9 ignorado; se falsa, o bloco \xE9 pulado e o \`senao\` (se houver) \xE9 executado. Depois, a execu\xE7\xE3o segue ap\xF3s o \`fimse\`.",
      "conceito": "Estrutura de decis\xE3o (sele\xE7\xE3o).",
      "errosComuns": [
        {
          "erro": "Esquecer o \`entao\`: \`se idade >= 18\`.",
          "tipoErro": "sintaxe",
          "dica": "Depois da condi\xE7\xE3o, a palavra \`entao\` abre o bloco."
        },
        {
          "erro": "Esquecer o \`fimse\`.",
          "tipoErro": "sintaxe",
          "dica": "Todo \`se\` precisa de um \`fimse\` correspondente. Confira a indenta\xE7\xE3o."
        },
        {
          "erro": "Usar \`>\` quando o limite tamb\xE9m vale: \`idade > 18\` exclui quem tem 18.",
          "tipoErro": "logico",
          "dica": "O que acontece quando \`idade\` vale exatamente 18? Teste o valor-limite."
        },
        {
          "erro": "Usar um n\xFAmero como condi\xE7\xE3o: \`se contador entao\`.",
          "tipoErro": "semantico",
          "dica": "A condi\xE7\xE3o precisa ser l\xF3gica. Compare explicitamente: \`se contador > 0 entao\`."
        },
        {
          "erro": "Usar v\xE1rios \`se\` independentes quando as op\xE7\xF5es s\xE3o excludentes.",
          "tipoErro": "estrategia",
          "dica": "Se s\xF3 um caminho deve acontecer, ligue-os com \`senao\` (ou use \`escolha\`)."
        }
      ],
      "equivalentes": {
        "c": "if (idade >= 18) {\\n    printf(\\"Maior de idade\\");\\n} else {\\n    printf(\\"Menor de idade\\");\\n}",
        "pascal": "if idade >= 18 then\\n  writeln('Maior de idade')\\nelse\\n  writeln('Menor de idade');"
      },
      "relacionados": [
        "escolha",
        "e",
        "ou",
        "nao",
        "maior-igual",
        "logico"
      ],
      "snippets": [
        {
          "rotulo": "se ... entao",
          "texto": "se \${1:condicao} entao\\n    $0\\nfimse"
        },
        {
          "rotulo": "se ... senao",
          "texto": "se \${1:condicao} entao\\n    \${2}\\nsenao\\n    $0\\nfimse"
        }
      ]
    },
    {
      "id": "escolha",
      "nome": "ESCOLHA",
      "categoria": "condicionais",
      "tipo": "comando",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "v2",
      "tokens": [
        {
          "token": "escolha",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "caso",
          "papel": "intermediario",
          "aliases": []
        },
        {
          "token": "outrocaso",
          "papel": "intermediario",
          "aliases": []
        },
        {
          "token": "fimescolha",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "escolha expressao\\n    caso valor1\\n        comandos\\n    caso valor2, valor3\\n        comandos\\n    outrocaso\\n        comandos\\nfimescolha",
      "resumo": "Escolhe um entre v\xE1rios caminhos conforme o valor de uma express\xE3o.",
      "descricao": "Compara o valor da express\xE3o com cada \`caso\`, na ordem, e executa o bloco do primeiro que combinar. Se nenhum combinar, executa o \`outrocaso\` (opcional). \xC9 a forma organizada de tratar menus e op\xE7\xF5es. Os valores dos \`caso\` devem ser literais ou constantes inteiros, caracteres ou textos. Diferente de C, a execu\xE7\xE3o N\xC3O continua para o caso seguinte.",
      "funcionalidades": [
        "Substitui uma sequ\xEAncia de \`se ... senao se\` quando se compara sempre a mesma express\xE3o.",
        "Um \`caso\` pode listar v\xE1rios valores separados por v\xEDrgula.",
        "\`outrocaso\` trata os valores inesperados."
      ],
      "exemplo": {
        "codigo": "inteiro opcao\\nleia opcao\\nescolha opcao\\n    caso 1\\n        escreva \\"Cadastrar\\"\\n    caso 2\\n        escreva \\"Listar\\"\\n    outrocaso\\n        escreva \\"Op\xE7\xE3o inv\xE1lida\\"\\nfimescolha",
        "explicacao": "Mostra a a\xE7\xE3o correspondente \xE0 op\xE7\xE3o digitada."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O valor \xE9 comparado com cada caso, em ordem; o primeiro que combina \xE9 executado e ent\xE3o o programa segue ap\xF3s \`fimescolha\`.",
      "conceito": "Sele\xE7\xE3o m\xFAltipla.",
      "errosComuns": [
        {
          "erro": "N\xE3o prever o \`outrocaso\` e deixar valores inesperados sem resposta.",
          "tipoErro": "estrategia",
          "dica": "Pense: o que o programa deve fazer se o usu\xE1rio digitar algo fora das op\xE7\xF5es?"
        },
        {
          "erro": "Esperar que a execu\xE7\xE3o continue no caso seguinte (como em C sem \`break\`).",
          "tipoErro": "conceitual",
          "dica": "No COMPO, s\xF3 o bloco do caso escolhido \xE9 executado."
        },
        {
          "erro": "Usar uma compara\xE7\xE3o como valor de caso: \`caso idade > 18\`.",
          "tipoErro": "sintaxe",
          "dica": "Cada caso \xE9 um valor, n\xE3o uma condi\xE7\xE3o. Para condi\xE7\xF5es, use \`se\`."
        }
      ],
      "equivalentes": {
        "c": "switch (opcao) {\\n    case 1: ...; break;\\n    case 2: ...; break;\\n    default: ...;\\n}",
        "pascal": "case opcao of\\n  1: ...;\\n  2: ...;\\nelse\\n  ...;\\nend;"
      },
      "relacionados": [
        "se",
        "igual"
      ],
      "snippets": [
        {
          "rotulo": "escolha ... caso",
          "texto": "escolha \${1:expressao}\\n    caso \${2:valor}\\n        \${3}\\n    outrocaso\\n        $0\\nfimescolha"
        }
      ]
    },
    {
      "id": "enquanto",
      "nome": "ENQUANTO",
      "categoria": "repeticao",
      "tipo": "comando",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "mvp",
      "tokens": [
        {
          "token": "enquanto",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "faca",
          "papel": "intermediario",
          "aliases": []
        },
        {
          "token": "fimenquanto",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "enquanto condicao faca\\n    comandos\\nfimenquanto",
      "resumo": "Repete um bloco enquanto a condi\xE7\xE3o for verdadeira.",
      "descricao": "A condi\xE7\xE3o \xE9 testada antes de cada repeti\xE7\xE3o. Se for falsa logo na primeira vez, o bloco n\xE3o executa nenhuma vez. Algo dentro do bloco precisa alterar a condi\xE7\xE3o; caso contr\xE1rio, a repeti\xE7\xE3o nunca termina (la\xE7o infinito) e o COMPO a interrompe ao atingir o limite de itera\xE7\xF5es, explicando o que aconteceu.",
      "funcionalidades": [
        "Testa antes de repetir: pode executar zero vezes.",
        "Ideal quando n\xE3o se sabe quantas repeti\xE7\xF5es ser\xE3o necess\xE1rias (ler at\xE9 o usu\xE1rio digitar 0, validar entrada).",
        "Trabalha naturalmente com contadores e acumuladores.",
        "Pode conter outros la\xE7os e decis\xF5es."
      ],
      "exemplo": {
        "codigo": "inteiro contador\\ncontador <- 1\\nenquanto contador <= 5 faca\\n    escreva contador\\n    contador <- contador + 1\\nfimenquanto",
        "explicacao": "Mostra os n\xFAmeros de 1 a 5. A cada volta, \`contador\` aumenta at\xE9 a condi\xE7\xE3o ficar falsa."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador testa a condi\xE7\xE3o; se verdadeira, executa o bloco e volta a testar; se falsa, pula para depois do \`fimenquanto\`.",
      "conceito": "Estrutura de repeti\xE7\xE3o com teste no in\xEDcio.",
      "errosComuns": [
        {
          "erro": "Esquecer de atualizar a vari\xE1vel da condi\xE7\xE3o (la\xE7o infinito).",
          "tipoErro": "logico",
          "dica": "O que, dentro do la\xE7o, faz a condi\xE7\xE3o ficar falsa em algum momento?"
        },
        {
          "erro": "N\xE3o dar valor inicial ao contador antes do la\xE7o.",
          "tipoErro": "semantico",
          "dica": "A vari\xE1vel do teste precisa ter um valor antes da primeira verifica\xE7\xE3o."
        },
        {
          "erro": "Errar o limite: \`<\` em vez de \`<=\` (ou o contr\xE1rio), fazendo uma volta a mais ou a menos.",
          "tipoErro": "logico",
          "dica": "Acompanhe o \xFAltimo valor do contador: ele deve ser processado?"
        },
        {
          "erro": "Esquecer o \`fimenquanto\` ou o \`faca\`.",
          "tipoErro": "sintaxe",
          "dica": "A estrutura completa \xE9 \`enquanto condicao faca ... fimenquanto\`."
        }
      ],
      "equivalentes": {
        "c": "while (contador <= 5) {\\n    printf(\\"%d\\\\n\\", contador);\\n    contador++;\\n}",
        "pascal": "while contador <= 5 do\\nbegin\\n  writeln(contador);\\n  contador := contador + 1;\\nend;"
      },
      "relacionados": [
        "para",
        "repita",
        "interrompa"
      ],
      "snippets": [
        {
          "rotulo": "enquanto ... faca",
          "texto": "enquanto \${1:condicao} faca\\n    $0\\nfimenquanto"
        }
      ]
    },
    {
      "id": "para",
      "nome": "PARA",
      "categoria": "repeticao",
      "tipo": "comando",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "mvp",
      "tokens": [
        {
          "token": "para",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "de",
          "papel": "intermediario",
          "aliases": []
        },
        {
          "token": "ate",
          "papel": "intermediario",
          "aliases": []
        },
        {
          "token": "passo",
          "papel": "intermediario",
          "aliases": []
        },
        {
          "token": "faca",
          "papel": "intermediario",
          "aliases": []
        },
        {
          "token": "fimpara",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "para variavel de inicio ate fim faca\\n    comandos\\nfimpara\\n\\npara variavel de inicio ate fim passo incremento faca\\n    comandos\\nfimpara",
      "resumo": "Repete um bloco um n\xFAmero conhecido de vezes, controlando o contador automaticamente.",
      "descricao": "A vari\xE1vel de controle come\xE7a em \`inicio\` e, a cada volta, avan\xE7a \`passo\` (1 se omitido) at\xE9 ultrapassar \`fim\`. Os limites s\xE3o inclu\xEDdos: \`para i de 1 ate 3\` percorre 1, 2 e 3. Com passo negativo, a contagem \xE9 regressiva e a repeti\xE7\xE3o continua enquanto a vari\xE1vel for maior ou igual a \`fim\`. A vari\xE1vel de controle deve ser inteira, estar declarada e n\xE3o pode ser alterada dentro do la\xE7o.",
      "funcionalidades": [
        "Inicializa, testa e atualiza o contador automaticamente.",
        "Os limites \`inicio\` e \`fim\` s\xE3o inclu\xEDdos.",
        "\`passo\` permite saltos maiores que 1 e contagem regressiva (passo negativo).",
        "Se \`inicio\` j\xE1 ultrapassa \`fim\` (com passo positivo), o bloco n\xE3o executa nenhuma vez.",
        "Passo igual a zero \xE9 erro."
      ],
      "exemplo": {
        "codigo": "inteiro i\\npara i de 1 ate 10 faca\\n    escreva \\"5 x \\", i, \\" = \\", 5 * i\\nfimpara",
        "explicacao": "Mostra a tabuada do 5: o \`i\` vai de 1 a 10, uma volta para cada valor."
      },
      "exemplosExtras": [
        {
          "titulo": "Contagem regressiva (passo negativo)",
          "codigo": "inteiro i\\npara i de 5 ate 1 passo -1 faca\\n    escreva i\\nfimpara\\nescreva \\"Fogo!\\"",
          "explicacao": "Mostra 5, 4, 3, 2, 1 e depois a mensagem final."
        }
      ],
      "oQueAcontece": "A vari\xE1vel recebe o valor inicial; a cada volta, o bloco executa e a vari\xE1vel avan\xE7a o passo; quando ultrapassa o limite, o la\xE7o termina.",
      "conceito": "Repeti\xE7\xE3o com n\xFAmero conhecido de vezes (contador).",
      "errosComuns": [
        {
          "erro": "Esquecer o \`fimpara\` ou o \`faca\`.",
          "tipoErro": "sintaxe",
          "dica": "A estrutura completa \xE9 \`para i de a ate b faca ... fimpara\`."
        },
        {
          "erro": "Usar \`para\` quando o n\xFAmero de repeti\xE7\xF5es depende de uma resposta do usu\xE1rio.",
          "tipoErro": "estrategia",
          "dica": "Se n\xE3o d\xE1 para saber de antem\xE3o quantas voltas ser\xE3o necess\xE1rias, \`enquanto\` ou \`repita\` combinam melhor."
        },
        {
          "erro": "Achar que \`ate 10\` para no 9.",
          "tipoErro": "conceitual",
          "dica": "O limite \xE9 inclu\xEDdo: o 10 tamb\xE9m \xE9 processado."
        },
        {
          "erro": "Alterar a vari\xE1vel de controle dentro do la\xE7o.",
          "tipoErro": "semantico",
          "dica": "Quem controla a contagem \xE9 o \`para\`. Se precisa de outro valor, use outra vari\xE1vel."
        },
        {
          "erro": "Contar de 10 at\xE9 1 sem \`passo -1\` e achar que o la\xE7o \\"n\xE3o funciona\\".",
          "tipoErro": "logico",
          "dica": "Com passo positivo, \`de 10 ate 1\` j\xE1 come\xE7a al\xE9m do limite. Para descer, use \`passo -1\`."
        }
      ],
      "equivalentes": {
        "c": "for (int i = 1; i <= 10; i++) {\\n    printf(\\"5 x %d = %d\\\\n\\", i, 5 * i);\\n}",
        "pascal": "for i := 1 to 10 do\\n  writeln('5 x ', i, ' = ', 5 * i);\\n{ regressivo: for i := 5 downto 1 do }"
      },
      "relacionados": [
        "enquanto",
        "repita",
        "vetor"
      ],
      "snippets": [
        {
          "rotulo": "para ... de ... ate",
          "texto": "para \${1:i} de \${2:1} ate \${3:10} faca\\n    $0\\nfimpara"
        },
        {
          "rotulo": "para ... passo",
          "texto": "para \${1:i} de \${2:10} ate \${3:1} passo \${4:-1} faca\\n    $0\\nfimpara"
        }
      ]
    },
    {
      "id": "repita",
      "nome": "REPITA",
      "categoria": "repeticao",
      "tipo": "comando",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "mvp",
      "tokens": [
        {
          "token": "repita",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "ate",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "repita\\n    comandos\\nate condicao",
      "resumo": "Repete um bloco at\xE9 que uma condi\xE7\xE3o se torne verdadeira; o teste \xE9 no final.",
      "descricao": "Executa o bloco e s\xF3 depois testa a condi\xE7\xE3o. Por isso o bloco executa pelo menos uma vez. A repeti\xE7\xE3o continua enquanto a condi\xE7\xE3o for FALSA e termina quando ela se torna verdadeira, o contr\xE1rio de \`enquanto\`. \xC9 ideal para validar entradas: pedir de novo at\xE9 receber um valor aceit\xE1vel.",
      "funcionalidades": [
        "Garante ao menos uma execu\xE7\xE3o do bloco.",
        "Para quando a condi\xE7\xE3o de \`ate\` for verdadeira.",
        "\xD3timo para valida\xE7\xE3o de entrada e menus que se repetem."
      ],
      "exemplo": {
        "codigo": "inteiro nota\\nrepita\\n    escreva \\"Digite uma nota entre 0 e 10:\\"\\n    leia nota\\nate nota >= 0 e nota <= 10",
        "explicacao": "Pede a nota repetidamente at\xE9 que o valor esteja na faixa permitida."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O bloco executa; ent\xE3o a condi\xE7\xE3o \xE9 testada. Se for falsa, volta ao in\xEDcio do bloco; se for verdadeira, o la\xE7o termina.",
      "conceito": "Estrutura de repeti\xE7\xE3o com teste no final.",
      "errosComuns": [
        {
          "erro": "Escrever em \`ate\` a condi\xE7\xE3o para continuar (em vez da condi\xE7\xE3o para parar).",
          "tipoErro": "conceitual",
          "dica": "Em \`repita ... ate X\`, o la\xE7o termina quando X \xE9 verdadeiro. Pergunte: quando quero parar?"
        },
        {
          "erro": "Esquecer o \`ate\` no final.",
          "tipoErro": "sintaxe",
          "dica": "O bloco \`repita\` \xE9 fechado por \`ate condicao\`, n\xE3o por \`fim\`."
        },
        {
          "erro": "Usar \`repita\` quando o bloco talvez n\xE3o deva executar nenhuma vez.",
          "tipoErro": "estrategia",
          "dica": "Se zero execu\xE7\xF5es \xE9 poss\xEDvel, use \`enquanto\`."
        }
      ],
      "equivalentes": {
        "c": "do {\\n    scanf(\\"%d\\", &nota);\\n} while (!(nota >= 0 && nota <= 10));",
        "pascal": "repeat\\n  readln(nota);\\nuntil (nota >= 0) and (nota <= 10);"
      },
      "relacionados": [
        "enquanto",
        "para",
        "leia"
      ],
      "snippets": [
        {
          "rotulo": "repita ... ate",
          "texto": "repita\\n    $0\\nate \${1:condicao}"
        }
      ]
    },
    {
      "id": "interrompa",
      "nome": "INTERROMPA",
      "categoria": "repeticao",
      "tipo": "comando",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "v2",
      "tokens": [
        {
          "token": "interrompa",
          "papel": "comando",
          "aliases": []
        }
      ],
      "sintaxe": "interrompa",
      "resumo": "Sai imediatamente da repeti\xE7\xE3o mais interna.",
      "descricao": "Encerra o la\xE7o (\`enquanto\`, \`para\` ou \`repita\`) em que est\xE1, e a execu\xE7\xE3o continua logo depois dele. Use com modera\xE7\xE3o: em geral, uma condi\xE7\xE3o de la\xE7o bem escrita expressa melhor a inten\xE7\xE3o do que uma sa\xEDda no meio do bloco.",
      "funcionalidades": [
        "Interrompe apenas o la\xE7o mais interno.",
        "Costuma ser combinado com um \`se\` dentro do la\xE7o."
      ],
      "exemplo": {
        "codigo": "inteiro i\\npara i de 1 ate 10 faca\\n    se i = 4 entao\\n        interrompa\\n    fimse\\n    escreva i\\nfimpara",
        "explicacao": "Mostra 1, 2 e 3: ao chegar em 4, o la\xE7o \xE9 encerrado."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O restante do bloco \xE9 ignorado e o programa segue ap\xF3s o fim do la\xE7o.",
      "conceito": "Controle de fluxo em repeti\xE7\xF5es.",
      "errosComuns": [
        {
          "erro": "Usar \`interrompa\` fora de uma repeti\xE7\xE3o.",
          "tipoErro": "semantico",
          "dica": "\`interrompa\` s\xF3 faz sentido dentro de \`enquanto\`, \`para\` ou \`repita\`."
        },
        {
          "erro": "Usar \`interrompa\` para compensar uma condi\xE7\xE3o de la\xE7o mal pensada.",
          "tipoErro": "estrategia",
          "dica": "Tente expressar a condi\xE7\xE3o de parada no pr\xF3prio la\xE7o."
        }
      ],
      "equivalentes": {
        "c": "break;",
        "pascal": "break;"
      },
      "relacionados": [
        "continue",
        "enquanto",
        "para"
      ],
      "snippets": []
    },
    {
      "id": "continue",
      "nome": "CONTINUE",
      "categoria": "repeticao",
      "tipo": "comando",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "v2",
      "tokens": [
        {
          "token": "continue",
          "papel": "comando",
          "aliases": []
        }
      ],
      "sintaxe": "continue",
      "resumo": "Pula o resto do bloco e vai para a pr\xF3xima repeti\xE7\xE3o.",
      "descricao": "Abandona a volta atual do la\xE7o e passa para a pr\xF3xima. No \`para\`, o contador avan\xE7a normalmente; no \`enquanto\` e no \`repita\`, a condi\xE7\xE3o \xE9 testada em seguida.",
      "funcionalidades": [
        "Evita blocos aninhados quando se quer ignorar certos valores.",
        "Afeta apenas o la\xE7o mais interno."
      ],
      "exemplo": {
        "codigo": "inteiro i\\npara i de 1 ate 5 faca\\n    se i % 2 = 0 entao\\n        continue\\n    fimse\\n    escreva i\\nfimpara",
        "explicacao": "Mostra apenas os \xEDmpares: 1, 3 e 5."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O restante do bloco \xE9 ignorado e come\xE7a a pr\xF3xima volta.",
      "conceito": "Controle de fluxo em repeti\xE7\xF5es.",
      "errosComuns": [
        {
          "erro": "Usar \`continue\` em um \`enquanto\` sem antes atualizar o contador (la\xE7o infinito).",
          "tipoErro": "logico",
          "dica": "Antes de \`continue\`, confirme que a vari\xE1vel da condi\xE7\xE3o foi atualizada."
        },
        {
          "erro": "Usar \`continue\` fora de uma repeti\xE7\xE3o.",
          "tipoErro": "semantico",
          "dica": "S\xF3 existe sentido dentro de um la\xE7o."
        }
      ],
      "equivalentes": {
        "c": "continue;",
        "pascal": "continue;"
      },
      "relacionados": [
        "interrompa",
        "enquanto",
        "para"
      ],
      "snippets": []
    },
    {
      "id": "vetor",
      "nome": "VETOR",
      "categoria": "vetores-matrizes",
      "tipo": "construcao",
      "nivel": 4,
      "nivelNome": "Dev Samurai",
      "status": "mvp",
      "tokens": [
        {
          "token": "[",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "]",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "tipo nome[tamanho]\\nnome[posicao] <- valor\\nescreva nome[posicao]",
      "resumo": "Conjunto de valores do mesmo tipo guardados sob um \xFAnico nome e acessados por posi\xE7\xE3o.",
      "descricao": "Um vetor guarda v\xE1rias vari\xE1veis do mesmo tipo em sequ\xEAncia. Cada elemento \xE9 acessado por sua posi\xE7\xE3o (\xEDndice), que come\xE7a em 0: um vetor de 5 elementos tem posi\xE7\xF5es de 0 a 4. O tamanho \xE9 fixo e deve ser um n\xFAmero inteiro positivo, literal ou constante. Os elementos come\xE7am sem valor. A fun\xE7\xE3o \`tamanho\` informa a quantidade de posi\xE7\xF5es. Vetores s\xE3o sempre passados por refer\xEAncia a fun\xE7\xF5es.",
      "funcionalidades": [
        "Declara\xE7\xE3o com tamanho fixo: \`real notas[5]\`.",
        "Leitura e altera\xE7\xE3o por \xEDndice: \`notas[0] <- 7.5\`, \`escreva notas[0]\`.",
        "O \xEDndice pode ser uma vari\xE1vel ou uma express\xE3o: \`notas[i + 1]\`.",
        "Costuma ser percorrido com \`para\` de 0 at\xE9 \`tamanho(v) - 1\`.",
        "Evita criar dezenas de vari\xE1veis parecidas (nota1, nota2, nota3...)."
      ],
      "exemplo": {
        "codigo": "real notas[3]\\ninteiro i\\nreal soma <- 0\\npara i de 0 ate 2 faca\\n    leia notas[i]\\n    soma <- soma + notas[i]\\nfimpara\\nescreva \\"M\xE9dia: \\", soma / tamanho(notas)",
        "explicacao": "L\xEA tr\xEAs notas em um vetor, soma todas e mostra a m\xE9dia."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador reserva um bloco de posi\xE7\xF5es consecutivas na mem\xF3ria; cada posi\xE7\xE3o funciona como uma vari\xE1vel independente, identificada pelo \xEDndice.",
      "conceito": "Estruturas de dados homog\xEAneas (arrays) e acesso por \xEDndice.",
      "errosComuns": [
        {
          "erro": "Acessar uma posi\xE7\xE3o que n\xE3o existe, como \`v[5]\` em um vetor de 5 elementos.",
          "tipoErro": "logico",
          "dica": "As posi\xE7\xF5es v\xE3o de 0 a tamanho - 1. Em um vetor de 5, a \xFAltima \xE9 \`v[4]\`."
        },
        {
          "erro": "Esquecer que a primeira posi\xE7\xE3o \xE9 0 e n\xE3o 1.",
          "tipoErro": "conceitual",
          "dica": "Pense no \xEDndice como \\"quantos elementos existem antes deste\\"."
        },
        {
          "erro": "Declarar o tamanho com uma vari\xE1vel: \`inteiro v[n]\`.",
          "tipoErro": "semantico",
          "dica": "O tamanho \xE9 fixo na declara\xE7\xE3o: use um n\xFAmero ou uma \`constante\`."
        },
        {
          "erro": "Tentar mostrar o vetor inteiro: \`escreva notas\`.",
          "tipoErro": "semantico",
          "dica": "Para mostrar os elementos, percorra o vetor com \`para\` e mostre um por vez."
        }
      ],
      "equivalentes": {
        "c": "double notas[3];\\nnotas[0] = 7.5;",
        "pascal": "var notas: array[0..2] of real;\\nnotas[0] := 7.5;"
      },
      "relacionados": [
        "matriz",
        "tamanho",
        "para",
        "constante",
        "vetor-literal"
      ],
      "snippets": [
        {
          "rotulo": "vetor",
          "texto": "\${1:inteiro} \${2:nome}[\${3:5}]"
        }
      ]
    },
    {
      "id": "matriz",
      "nome": "MATRIZ",
      "categoria": "vetores-matrizes",
      "tipo": "construcao",
      "nivel": 4,
      "nivelNome": "Dev Samurai",
      "status": "mvp",
      "tokens": [],
      "sintaxe": "tipo nome[linhas][colunas]\\nnome[linha][coluna] <- valor",
      "resumo": "Tabela de valores do mesmo tipo, acessados por linha e coluna.",
      "descricao": "Uma matriz \xE9 um vetor de vetores: usa dois \xEDndices, o primeiro para a linha e o segundo para a coluna, ambos come\xE7ando em 0. \xC9 natural percorr\xEA-la com dois \`para\` aninhados: o externo para as linhas, o interno para as colunas. \`tamanho(m)\` informa o n\xFAmero de linhas e \`tamanho(m[0])\`, o de colunas.",
      "funcionalidades": [
        "Declara\xE7\xE3o com dois tamanhos fixos: \`inteiro tabela[2][3]\`.",
        "Acesso por dois \xEDndices: \`tabela[1][2]\`.",
        "Percurso com dois la\xE7os \`para\` aninhados.",
        "Passada a fun\xE7\xF5es por refer\xEAncia."
      ],
      "exemplo": {
        "codigo": "inteiro tabela[2][3]\\ninteiro i, j\\npara i de 0 ate 1 faca\\n    para j de 0 ate 2 faca\\n        tabela[i][j] <- i * 3 + j\\n    fimpara\\nfimpara\\nescreva tabela[1][2]",
        "explicacao": "Preenche uma tabela de 2 linhas e 3 colunas com os n\xFAmeros de 0 a 5 e mostra o \xFAltimo (5)."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador reserva uma grade de posi\xE7\xF5es; cada par (linha, coluna) identifica uma posi\xE7\xE3o.",
      "conceito": "Estruturas de dados bidimensionais.",
      "errosComuns": [
        {
          "erro": "Trocar linha e coluna: usar \`m[j][i]\` em vez de \`m[i][j]\`.",
          "tipoErro": "logico",
          "dica": "O primeiro \xEDndice \xE9 sempre a linha; o segundo, a coluna."
        },
        {
          "erro": "Usar os tamanhos como limites dos la\xE7os: \`de 0 ate 2\` em uma matriz de 2 linhas.",
          "tipoErro": "logico",
          "dica": "O \xFAltimo \xEDndice \xE9 tamanho - 1."
        },
        {
          "erro": "Usar um s\xF3 \xEDndice em uma matriz: \`tabela[1]\`.",
          "tipoErro": "semantico",
          "dica": "Uma matriz precisa de dois \xEDndices para chegar a um valor."
        }
      ],
      "equivalentes": {
        "c": "int tabela[2][3];\\ntabela[1][2] = 5;",
        "pascal": "var tabela: array[0..1, 0..2] of integer;\\ntabela[1, 2] := 5;"
      },
      "relacionados": [
        "vetor",
        "para",
        "tamanho"
      ],
      "snippets": [
        {
          "rotulo": "matriz",
          "texto": "\${1:inteiro} \${2:nome}[\${3:3}][\${4:3}]"
        }
      ]
    },
    {
      "id": "vetor-literal",
      "nome": "VETOR COM VALORES INICIAIS",
      "categoria": "vetores-matrizes",
      "tipo": "construcao",
      "nivel": 4,
      "nivelNome": "Dev Samurai",
      "status": "v2",
      "tokens": [
        {
          "token": "{",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "}",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "tipo nome[tamanho] <- {valor1, valor2, ...}",
      "resumo": "Declara um vetor j\xE1 preenchido com valores.",
      "descricao": "Evita escrever uma atribui\xE7\xE3o para cada posi\xE7\xE3o. A quantidade de valores deve ser igual ao tamanho do vetor.",
      "funcionalidades": [
        "Preenche todas as posi\xE7\xF5es na declara\xE7\xE3o.",
        "Serve para montar dados de teste rapidamente."
      ],
      "exemplo": {
        "codigo": "inteiro numeros[4] <- {10, 20, 30, 40}\\nescreva numeros[2]",
        "explicacao": "Declara o vetor com quatro valores e mostra o terceiro (30)."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Cada valor entre chaves \xE9 guardado na posi\xE7\xE3o correspondente, na ordem.",
      "conceito": "Inicializa\xE7\xE3o de estruturas de dados.",
      "errosComuns": [
        {
          "erro": "Informar mais ou menos valores do que o tamanho do vetor.",
          "tipoErro": "semantico",
          "dica": "A quantidade de valores entre chaves deve ser igual ao tamanho declarado."
        },
        {
          "erro": "Misturar tipos na lista: \`{1, \\"dois\\", 3}\`.",
          "tipoErro": "semantico",
          "dica": "Todos os valores devem ter o tipo do vetor."
        }
      ],
      "equivalentes": {
        "c": "int numeros[4] = {10, 20, 30, 40};",
        "pascal": "const numeros: array[0..3] of integer = (10, 20, 30, 40);"
      },
      "relacionados": [
        "vetor"
      ],
      "snippets": []
    },
    {
      "id": "funcao",
      "nome": "FUNCAO",
      "categoria": "modularizacao",
      "tipo": "comando",
      "nivel": 4,
      "nivelNome": "Dev Samurai",
      "status": "mvp",
      "tokens": [
        {
          "token": "funcao",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "fimfuncao",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "funcao tipo_de_retorno nome(tipo parametro1, tipo parametro2)\\n    comandos\\n    retorne valor\\nfimfuncao",
      "resumo": "Bloco nomeado que recebe valores, faz um c\xE1lculo e devolve um resultado.",
      "descricao": "Uma fun\xE7\xE3o isola uma tarefa com nome pr\xF3prio, para que possa ser reutilizada e testada separadamente. As fun\xE7\xF5es ficam antes de \`inicio\`. Os PAR\xC2METROS s\xE3o os valores de entrada declarados na defini\xE7\xE3o; os ARGUMENTOS s\xE3o os valores reais fornecidos na chamada. A fun\xE7\xE3o devolve exatamente um valor, com \`retorne\`, do tipo declarado. Vari\xE1veis criadas dentro dela s\xE3o locais. Uma fun\xE7\xE3o pode chamar outras e a si mesma (recurs\xE3o), com limite de profundidade.",
      "funcionalidades": [
        "Reaproveita c\xF3digo: escreve-se uma vez e chama-se v\xE1rias vezes.",
        "Recebe zero ou mais par\xE2metros, cada um com seu tipo.",
        "Devolve um valor que pode ser usado em express\xF5es: \`quadrado(5) + 1\`.",
        "Tem vari\xE1veis locais, invis\xEDveis fora dela.",
        "Permite dividir um problema grande em partes pequenas (decomposi\xE7\xE3o)."
      ],
      "exemplo": {
        "codigo": "funcao inteiro quadrado(inteiro n)\\n    retorne n * n\\nfimfuncao\\n\\ninicio\\n    escreva quadrado(5)\\nfim",
        "explicacao": "Define a fun\xE7\xE3o \`quadrado\` e a chama com o argumento 5; o programa mostra 25."
      },
      "exemplosExtras": [
        {
          "titulo": "Recurs\xE3o: a fun\xE7\xE3o chama a si mesma",
          "codigo": "funcao inteiro fatorial(inteiro n)\\n    se n <= 1 entao\\n        retorne 1\\n    fimse\\n    retorne n * fatorial(n - 1)\\nfimfuncao",
          "explicacao": "O caso \`n <= 1\` \xE9 a condi\xE7\xE3o de parada; sem ela, a recurs\xE3o nunca terminaria."
        }
      ],
      "oQueAcontece": "Definir uma fun\xE7\xE3o n\xE3o executa nada. Quando ela \xE9 chamada, os argumentos s\xE3o copiados para os par\xE2metros, o corpo \xE9 executado at\xE9 um \`retorne\`, e o valor devolvido substitui a chamada na express\xE3o.",
      "conceito": "Modulariza\xE7\xE3o, abstra\xE7\xE3o e reuso.",
      "errosComuns": [
        {
          "erro": "Definir a fun\xE7\xE3o e nunca cham\xE1-la.",
          "tipoErro": "logico",
          "dica": "Definir ensina o computador a fazer algo; para que seja feito, \xE9 preciso chamar a fun\xE7\xE3o."
        },
        {
          "erro": "Esquecer o \`retorne\`, ou deixar algum caminho sem retorno.",
          "tipoErro": "semantico",
          "dica": "Toda fun\xE7\xE3o precisa devolver um valor em todos os caminhos poss\xEDveis."
        },
        {
          "erro": "Usar \`escreva\` dentro da fun\xE7\xE3o quando o resultado deveria ser devolvido.",
          "tipoErro": "conceitual",
          "dica": "Quem calcula devolve com \`retorne\`; quem chama decide se mostra ou guarda o resultado."
        },
        {
          "erro": "Usar fora da fun\xE7\xE3o uma vari\xE1vel criada dentro dela.",
          "tipoErro": "semantico",
          "dica": "Vari\xE1veis locais s\xF3 existem dentro da fun\xE7\xE3o. Para trazer o valor para fora, use \`retorne\`."
        },
        {
          "erro": "Chamar com quantidade ou tipos de argumentos diferentes dos par\xE2metros.",
          "tipoErro": "semantico",
          "dica": "Confira a defini\xE7\xE3o: cada argumento corresponde a um par\xE2metro, na mesma ordem."
        }
      ],
      "equivalentes": {
        "c": "int quadrado(int n) {\\n    return n * n;\\n}",
        "pascal": "function quadrado(n: integer): integer;\\nbegin\\n  quadrado := n * n;\\nend;"
      },
      "relacionados": [
        "procedimento",
        "retorne",
        "chamada-subprograma",
        "ref"
      ],
      "snippets": [
        {
          "rotulo": "funcao",
          "texto": "funcao \${1:inteiro} \${2:nome}(\${3:inteiro n})\\n    $0\\n    retorne \${4:valor}\\nfimfuncao"
        }
      ]
    },
    {
      "id": "procedimento",
      "nome": "PROCEDIMENTO",
      "categoria": "modularizacao",
      "tipo": "comando",
      "nivel": 4,
      "nivelNome": "Dev Samurai",
      "status": "mvp",
      "tokens": [
        {
          "token": "procedimento",
          "papel": "abre",
          "aliases": []
        },
        {
          "token": "fimprocedimento",
          "papel": "fecha",
          "aliases": []
        }
      ],
      "sintaxe": "procedimento nome(tipo parametro1, tipo parametro2)\\n    comandos\\nfimprocedimento",
      "resumo": "Bloco nomeado que executa uma tarefa, sem devolver valor.",
      "descricao": "Parecido com a fun\xE7\xE3o, mas serve para realizar uma a\xE7\xE3o (mostrar algo, preencher um vetor, trocar valores) em vez de calcular um resultado. \xC9 chamado como um comando isolado, nunca dentro de uma express\xE3o. \`retorne\` sem valor encerra o procedimento antes do fim.",
      "funcionalidades": [
        "Recebe zero ou mais par\xE2metros.",
        "N\xE3o devolve valor.",
        "\xC9 chamado como um comando: \`saudacao(\\"Ana\\")\`.",
        "Com \`ref\` (ou vetores e matrizes), pode alterar vari\xE1veis de quem o chamou."
      ],
      "exemplo": {
        "codigo": "procedimento saudacao(texto nome)\\n    escreva \\"Ol\xE1, \\", nome, \\"!\\"\\nfimprocedimento\\n\\ninicio\\n    saudacao(\\"Ana\\")\\nfim",
        "explicacao": "O procedimento mostra uma sauda\xE7\xE3o; a chamada passa o texto \\"Ana\\" como argumento."
      },
      "exemplosExtras": [],
      "oQueAcontece": "A chamada copia os argumentos para os par\xE2metros, executa o bloco e, ao terminar, a execu\xE7\xE3o volta para a linha seguinte \xE0 chamada.",
      "conceito": "Modulariza\xE7\xE3o: a\xE7\xF5es reutiliz\xE1veis.",
      "errosComuns": [
        {
          "erro": "Usar um procedimento em uma express\xE3o: \`x <- saudacao(\\"Ana\\")\`.",
          "tipoErro": "semantico",
          "dica": "Procedimento n\xE3o devolve valor. Se precisa de um resultado, use uma fun\xE7\xE3o."
        },
        {
          "erro": "Devolver valor com \`retorne x\` dentro do procedimento.",
          "tipoErro": "semantico",
          "dica": "No procedimento, \`retorne\` n\xE3o leva valor."
        },
        {
          "erro": "Escolher procedimento quando o problema pede um c\xE1lculo reutiliz\xE1vel.",
          "tipoErro": "estrategia",
          "dica": "Se o resultado ser\xE1 usado em outras contas, uma fun\xE7\xE3o \xE9 o caminho."
        }
      ],
      "equivalentes": {
        "c": "void saudacao(char nome[]) {\\n    printf(\\"Ol\xE1, %s!\\\\n\\", nome);\\n}",
        "pascal": "procedure saudacao(nome: string);\\nbegin\\n  writeln('Ol\xE1, ', nome, '!');\\nend;"
      },
      "relacionados": [
        "funcao",
        "retorne",
        "chamada-subprograma",
        "ref"
      ],
      "snippets": [
        {
          "rotulo": "procedimento",
          "texto": "procedimento \${1:nome}(\${2:texto t})\\n    $0\\nfimprocedimento"
        }
      ]
    },
    {
      "id": "retorne",
      "nome": "RETORNE",
      "categoria": "modularizacao",
      "tipo": "comando",
      "nivel": 4,
      "nivelNome": "Dev Samurai",
      "status": "mvp",
      "tokens": [
        {
          "token": "retorne",
          "papel": "comando",
          "aliases": []
        }
      ],
      "sintaxe": "retorne expressao\\nretorne",
      "resumo": "Encerra a fun\xE7\xE3o e devolve um valor a quem a chamou.",
      "descricao": "Avalia a express\xE3o, encerra imediatamente a fun\xE7\xE3o e entrega o resultado no lugar da chamada. Comandos escritos depois do \`retorne\` n\xE3o s\xE3o executados. Pode aparecer em v\xE1rios pontos (por exemplo, dentro de \`se\`). Em um procedimento, \`retorne\` sem valor apenas encerra o bloco.",
      "funcionalidades": [
        "Termina a fun\xE7\xE3o na hora.",
        "O valor deve ter o tipo declarado na fun\xE7\xE3o (inteiro pode virar real, mas n\xE3o o contr\xE1rio).",
        "Pode aparecer em v\xE1rios caminhos da fun\xE7\xE3o."
      ],
      "exemplo": {
        "codigo": "funcao inteiro maior(inteiro a, inteiro b)\\n    se a > b entao\\n        retorne a\\n    fimse\\n    retorne b\\nfimfuncao",
        "explicacao": "Devolve o maior dos dois valores: se \`a\` for maior, a fun\xE7\xE3o termina em \`retorne a\`."
      },
      "exemplosExtras": [],
      "oQueAcontece": "A execu\xE7\xE3o sai da fun\xE7\xE3o e o valor devolvido aparece onde a fun\xE7\xE3o foi chamada.",
      "conceito": "Retorno de valores.",
      "errosComuns": [
        {
          "erro": "Escrever comandos depois do \`retorne\` esperando que executem.",
          "tipoErro": "logico",
          "dica": "A fun\xE7\xE3o termina no \`retorne\`: o que vem depois nunca roda."
        },
        {
          "erro": "Devolver um valor de tipo diferente do declarado.",
          "tipoErro": "semantico",
          "dica": "Compare o tipo do \`retorne\` com o tipo da fun\xE7\xE3o."
        },
        {
          "erro": "Usar \`retorne\` fora de uma fun\xE7\xE3o ou procedimento.",
          "tipoErro": "semantico",
          "dica": "O bloco principal termina em \`fim\`, n\xE3o em \`retorne\`."
        }
      ],
      "equivalentes": {
        "c": "return a;",
        "pascal": "maior := a;   { atribui ao nome da fun\xE7\xE3o }\\nexit;"
      },
      "relacionados": [
        "funcao",
        "procedimento"
      ],
      "snippets": [
        {
          "rotulo": "retorne",
          "texto": "retorne \${1:valor}"
        }
      ]
    },
    {
      "id": "chamada-subprograma",
      "nome": "CHAMADA DE FUN\xC7\xC3O/PROCEDIMENTO",
      "categoria": "modularizacao",
      "tipo": "construcao",
      "nivel": 4,
      "nivelNome": "Dev Samurai",
      "status": "mvp",
      "tokens": [],
      "sintaxe": "variavel <- nome(argumento1, argumento2)\\nnome(argumento1, argumento2)",
      "resumo": "Executa uma fun\xE7\xE3o ou procedimento, entregando a ele os argumentos.",
      "descricao": "A chamada usa o nome seguido de par\xEAnteses com os ARGUMENTOS (valores reais). Cada argumento corresponde, na ordem, a um PAR\xC2METRO da defini\xE7\xE3o. Fun\xE7\xF5es podem ser chamadas dentro de express\xF5es; procedimentos, apenas como comandos isolados. Por padr\xE3o, os argumentos s\xE3o copiados: alterar o par\xE2metro dentro da fun\xE7\xE3o n\xE3o muda a vari\xE1vel original.",
      "funcionalidades": [
        "Argumentos podem ser valores, vari\xE1veis ou express\xF5es.",
        "A quantidade e os tipos precisam combinar com os par\xE2metros.",
        "Fun\xE7\xF5es podem ser usadas dentro de outras chamadas: \`maior(maior(a, b), c)\`."
      ],
      "exemplo": {
        "codigo": "funcao real media(real a, real b)\\n    retorne (a + b) / 2\\nfimfuncao\\n\\ninicio\\n    real m\\n    m <- media(7, 8)\\n    escreva m\\nfim",
        "explicacao": "\`media(7, 8)\` envia dois argumentos; o valor devolvido (7.5) \xE9 guardado em \`m\`."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os argumentos s\xE3o avaliados e copiados para os par\xE2metros; o subprograma executa; o valor devolvido (se houver) assume o lugar da chamada.",
      "conceito": "Par\xE2metros e argumentos.",
      "errosComuns": [
        {
          "erro": "Confundir a ordem dos argumentos.",
          "tipoErro": "logico",
          "dica": "Os argumentos s\xE3o associados aos par\xE2metros pela posi\xE7\xE3o, n\xE3o pelo nome."
        },
        {
          "erro": "Chamar sem os par\xEAnteses: \`saudacao\`.",
          "tipoErro": "sintaxe",
          "dica": "A chamada sempre tem par\xEAnteses, mesmo sem argumentos: \`saudacao()\`."
        },
        {
          "erro": "Esperar que a fun\xE7\xE3o altere a vari\xE1vel passada como argumento.",
          "tipoErro": "conceitual",
          "dica": "A fun\xE7\xE3o recebe uma c\xF3pia. Para alterar a original, use o resultado do \`retorne\` ou um par\xE2metro \`ref\`."
        }
      ],
      "equivalentes": {
        "c": "m = media(7, 8);",
        "pascal": "m := media(7, 8);"
      },
      "relacionados": [
        "funcao",
        "procedimento",
        "parenteses",
        "ref"
      ],
      "snippets": []
    },
    {
      "id": "ref",
      "nome": "REF (PASSAGEM POR REFER\xCANCIA)",
      "categoria": "modularizacao",
      "tipo": "comando",
      "nivel": 5,
      "nivelNome": "Dev Jedi",
      "status": "v2",
      "tokens": [
        {
          "token": "ref",
          "papel": "modificador",
          "aliases": []
        }
      ],
      "sintaxe": "procedimento nome(ref tipo parametro)",
      "resumo": "Faz o par\xE2metro representar a pr\xF3pria vari\xE1vel de quem chamou, e n\xE3o uma c\xF3pia.",
      "descricao": "Com \`ref\`, o subprograma trabalha diretamente na vari\xE1vel original: qualquer altera\xE7\xE3o no par\xE2metro aparece l\xE1 fora. \xC9 \xFAtil quando \xE9 preciso devolver mais de um resultado ou modificar os dados de quem chamou. O argumento deve ser uma vari\xE1vel (ou posi\xE7\xE3o de vetor), n\xE3o um valor ou express\xE3o.",
      "funcionalidades": [
        "Permite que um procedimento altere vari\xE1veis externas.",
        "Possibilita \\"devolver\\" v\xE1rios valores.",
        "Vetores e matrizes j\xE1 s\xE3o passados por refer\xEAncia, sem necessidade de \`ref\`."
      ],
      "exemplo": {
        "codigo": "procedimento troca(ref inteiro a, ref inteiro b)\\n    inteiro temp\\n    temp <- a\\n    a <- b\\n    b <- temp\\nfimprocedimento\\n\\ninicio\\n    inteiro x <- 1\\n    inteiro y <- 2\\n    troca(x, y)\\n    escreva x, \\" \\", y\\nfim",
        "explicacao": "Os valores de x e y s\xE3o trocados: o programa mostra 2 1."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Em vez de copiar o valor, o par\xE2metro passa a ser outro nome para a vari\xE1vel original.",
      "conceito": "Passagem de par\xE2metros por valor e por refer\xEAncia.",
      "errosComuns": [
        {
          "erro": "Passar um valor ou express\xE3o em par\xE2metro \`ref\`: \`troca(1, x + 1)\`.",
          "tipoErro": "semantico",
          "dica": "Um par\xE2metro \`ref\` precisa de uma vari\xE1vel para ser alterada."
        },
        {
          "erro": "Esquecer o \`ref\` e se perguntar por que a vari\xE1vel de fora n\xE3o mudou.",
          "tipoErro": "conceitual",
          "dica": "Sem \`ref\`, o subprograma altera apenas a sua c\xF3pia."
        }
      ],
      "equivalentes": {
        "c": "void troca(int *a, int *b) { ... }   // chamada: troca(&x, &y);",
        "pascal": "procedure troca(var a, b: integer);"
      },
      "relacionados": [
        "procedimento",
        "funcao",
        "chamada-subprograma"
      ],
      "snippets": []
    },
    {
      "id": "abs",
      "nome": "ABS",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "abs",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "abs(numero)   // mesmo tipo do argumento",
      "resumo": "Valor absoluto: o n\xFAmero sem o sinal.",
      "descricao": "Devolve a dist\xE2ncia do n\xFAmero at\xE9 zero: \`abs(-5)\` vale 5 e \`abs(5)\` vale 5. \xDAtil para calcular diferen\xE7as sem se preocupar com a ordem e para comparar reais com toler\xE2ncia.",
      "funcionalidades": [
        "Aceita inteiro ou real e devolve o mesmo tipo.",
        "Comparar reais com toler\xE2ncia: \`abs(a - b) < 0.0001\`."
      ],
      "exemplo": {
        "codigo": "escreva abs(-7)\\nescreva abs(3 - 10)",
        "explicacao": "Mostra 7 e 7."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O sinal negativo, se houver, \xE9 removido.",
      "conceito": "Fun\xE7\xF5es matem\xE1ticas; valor absoluto.",
      "errosComuns": [
        {
          "erro": "Usar \`abs\` com texto.",
          "tipoErro": "semantico",
          "dica": "\`abs\` s\xF3 aceita n\xFAmeros."
        }
      ],
      "equivalentes": {
        "c": "abs(x)   // int;  fabs(x) // double",
        "pascal": "abs(x)"
      },
      "relacionados": [
        "real",
        "subtracao"
      ],
      "snippets": [
        {
          "rotulo": "abs",
          "texto": "abs(\${1:x})"
        }
      ]
    },
    {
      "id": "raiz",
      "nome": "RAIZ",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "raiz",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "raiz(numero)   // resulta em real",
      "resumo": "Raiz quadrada de um n\xFAmero.",
      "descricao": "Devolve a raiz quadrada: \`raiz(16)\` vale 4. O resultado \xE9 sempre real. Calcular a raiz de um n\xFAmero negativo gera um erro de execu\xE7\xE3o explicativo.",
      "funcionalidades": [
        "Aceita inteiro ou real; sempre devolve real.",
        "\xDAtil em geometria (Pit\xE1goras) e em testes de n\xFAmeros primos."
      ],
      "exemplo": {
        "codigo": "real catetoA <- 3\\nreal catetoB <- 4\\nescreva raiz(catetoA ^ 2 + catetoB ^ 2)",
        "explicacao": "Calcula a hipotenusa de um tri\xE2ngulo ret\xE2ngulo: 5."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador calcula o n\xFAmero que, multiplicado por ele mesmo, resulta no valor informado.",
      "conceito": "Fun\xE7\xF5es matem\xE1ticas.",
      "errosComuns": [
        {
          "erro": "Calcular a raiz de um valor negativo.",
          "tipoErro": "estrategia",
          "dica": "Teste com \`se x >= 0 entao\` antes de chamar \`raiz\`."
        },
        {
          "erro": "Guardar o resultado de \`raiz\` em uma vari\xE1vel inteira.",
          "tipoErro": "semantico",
          "dica": "O resultado \xE9 real. Use \`real\` ou converta com \`trunca\`."
        }
      ],
      "equivalentes": {
        "c": "sqrt(x)   // #include <math.h>",
        "pascal": "sqrt(x)"
      },
      "relacionados": [
        "potencia",
        "funcao-potencia"
      ],
      "snippets": [
        {
          "rotulo": "raiz",
          "texto": "raiz(\${1:x})"
        }
      ]
    },
    {
      "id": "funcao-potencia",
      "nome": "POTENCIA",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "v2",
      "tokens": [
        {
          "token": "potencia",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "potencia(base, expoente)",
      "resumo": "Eleva a base ao expoente (equivale ao operador \`^\`).",
      "descricao": "Faz o mesmo que \`base ^ expoente\`. Existe para facilitar a transi\xE7\xE3o para linguagens em que a pot\xEAncia \xE9 uma fun\xE7\xE3o.",
      "funcionalidades": [
        "\`potencia(2, 10)\` vale 1024.",
        "Mesmas regras de tipo do operador \`^\`: inteiros d\xE3o inteiro (expoente negativo \xE9 erro); com algum real, o resultado \xE9 real."
      ],
      "exemplo": {
        "codigo": "escreva potencia(2, 10)",
        "explicacao": "Mostra 1024."
      },
      "exemplosExtras": [],
      "oQueAcontece": "A base \xE9 multiplicada por ela mesma \`expoente\` vezes.",
      "conceito": "Fun\xE7\xF5es matem\xE1ticas.",
      "errosComuns": [
        {
          "erro": "Inverter base e expoente.",
          "tipoErro": "logico",
          "dica": "O primeiro argumento \xE9 a base; o segundo, o expoente."
        }
      ],
      "equivalentes": {
        "c": "pow(base, expoente)",
        "pascal": "power(base, expoente)"
      },
      "relacionados": [
        "potencia",
        "raiz"
      ],
      "snippets": []
    },
    {
      "id": "arredonda",
      "nome": "ARREDONDA",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "arredonda",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "arredonda(numero)             // resulta em inteiro\\narredonda(numero, casas)      // resulta em real",
      "resumo": "Arredonda um n\xFAmero para o valor mais pr\xF3ximo.",
      "descricao": "Sem o segundo argumento, devolve o inteiro mais pr\xF3ximo: \`arredonda(2.6)\` vale 3 e \`arredonda(2.4)\` vale 2. Valores na metade arredondam para longe do zero (2.5 vira 3; -2.5 vira -3). Com \`casas\`, mant\xE9m essa quantidade de casas decimais e devolve real: \`arredonda(3.14159, 2)\` vale 3.14.",
      "funcionalidades": [
        "Converte real em inteiro de forma expl\xEDcita.",
        "Controla o n\xFAmero de casas decimais exibidas em resultados."
      ],
      "exemplo": {
        "codigo": "real media <- 7.66666\\nescreva arredonda(media)\\nescreva arredonda(media, 2)",
        "explicacao": "Mostra 8 e depois 7.67."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O valor \xE9 aproximado para o inteiro (ou a casa decimal) mais pr\xF3ximo.",
      "conceito": "Convers\xE3o entre real e inteiro.",
      "errosComuns": [
        {
          "erro": "Confundir \`arredonda\` com \`trunca\`.",
          "tipoErro": "conceitual",
          "dica": "\`arredonda(3.9)\` vale 4; \`trunca(3.9)\` vale 3 (apenas descarta a parte decimal)."
        },
        {
          "erro": "Arredondar em um passo intermedi\xE1rio e acumular erros.",
          "tipoErro": "estrategia",
          "dica": "Arredonde apenas o resultado final, n\xE3o os valores intermedi\xE1rios."
        }
      ],
      "equivalentes": {
        "c": "round(x)   // #include <math.h>",
        "pascal": "round(x)"
      },
      "relacionados": [
        "trunca",
        "real",
        "inteiro"
      ],
      "snippets": [
        {
          "rotulo": "arredonda",
          "texto": "arredonda(\${1:x})"
        }
      ]
    },
    {
      "id": "trunca",
      "nome": "TRUNCA",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "trunca",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "trunca(numero)   // resulta em inteiro",
      "resumo": "Descarta a parte decimal, mantendo apenas a parte inteira.",
      "descricao": "Corta o que vem depois da v\xEDrgula, sem arredondar: \`trunca(3.9)\` vale 3 e \`trunca(-3.9)\` vale -3.",
      "funcionalidades": [
        "Converte real em inteiro de forma expl\xEDcita.",
        "\xDAtil para obter a parte inteira de um resultado."
      ],
      "exemplo": {
        "codigo": "real preco <- 9.99\\ninteiro reais\\nreais <- trunca(preco)\\nescreva reais",
        "explicacao": "Guarda 9, ignorando os centavos."
      },
      "exemplosExtras": [],
      "oQueAcontece": "A parte decimal \xE9 removida.",
      "conceito": "Convers\xE3o entre real e inteiro.",
      "errosComuns": [
        {
          "erro": "Usar \`trunca\` esperando arredondamento.",
          "tipoErro": "conceitual",
          "dica": "\`trunca\` n\xE3o aproxima: apenas descarta os decimais. Para aproximar, use \`arredonda\`."
        }
      ],
      "equivalentes": {
        "c": "(int) x   // ou trunc(x)",
        "pascal": "trunc(x)"
      },
      "relacionados": [
        "arredonda",
        "piso",
        "divisao-inteira"
      ],
      "snippets": [
        {
          "rotulo": "trunca",
          "texto": "trunca(\${1:x})"
        }
      ]
    },
    {
      "id": "piso",
      "nome": "PISO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "v2",
      "tokens": [
        {
          "token": "piso",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "piso(numero)   // resulta em inteiro",
      "resumo": "Maior inteiro que n\xE3o ultrapassa o n\xFAmero (arredonda para baixo).",
      "descricao": "\`piso(3.9)\` vale 3 e \`piso(-3.1)\` vale -4. Difere de \`trunca\` nos n\xFAmeros negativos.",
      "funcionalidades": [
        "Arredondamento sempre para baixo."
      ],
      "exemplo": {
        "codigo": "escreva piso(3.9)\\nescreva piso(-3.1)",
        "explicacao": "Mostra 3 e -4."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O n\xFAmero \xE9 levado ao inteiro imediatamente abaixo (ou igual).",
      "conceito": "Fun\xE7\xF5es matem\xE1ticas.",
      "errosComuns": [
        {
          "erro": "Achar que \`piso\` e \`trunca\` s\xE3o iguais para negativos.",
          "tipoErro": "conceitual",
          "dica": "Com -3.1, \`trunca\` d\xE1 -3 e \`piso\` d\xE1 -4."
        }
      ],
      "equivalentes": {
        "c": "floor(x)",
        "pascal": "floor(x)"
      },
      "relacionados": [
        "teto",
        "trunca"
      ],
      "snippets": []
    },
    {
      "id": "teto",
      "nome": "TETO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "v2",
      "tokens": [
        {
          "token": "teto",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "teto(numero)   // resulta em inteiro",
      "resumo": "Menor inteiro que n\xE3o \xE9 menor que o n\xFAmero (arredonda para cima).",
      "descricao": "\`teto(3.1)\` vale 4 e \`teto(-3.9)\` vale -3. \xDAtil para saber quantas caixas, viagens ou p\xE1ginas s\xE3o necess\xE1rias.",
      "funcionalidades": [
        "Arredondamento sempre para cima."
      ],
      "exemplo": {
        "codigo": "real alunos <- 31\\nescreva teto(alunos / 10)",
        "explicacao": "31 alunos em grupos de 10 exigem 4 grupos."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O n\xFAmero \xE9 levado ao inteiro imediatamente acima (ou igual).",
      "conceito": "Fun\xE7\xF5es matem\xE1ticas.",
      "errosComuns": [
        {
          "erro": "Usar \`arredonda\` quando \xE9 preciso garantir \\"o suficiente\\".",
          "tipoErro": "logico",
          "dica": "\`arredonda(3.1)\` vale 3, mas se precisa de 4 unidades inteiras, o correto \xE9 \`teto\`."
        }
      ],
      "equivalentes": {
        "c": "ceil(x)",
        "pascal": "ceil(x)"
      },
      "relacionados": [
        "piso",
        "arredonda"
      ],
      "snippets": []
    },
    {
      "id": "maximo",
      "nome": "MAXIMO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "v2",
      "tokens": [
        {
          "token": "maximo",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "maximo(a, b)",
      "resumo": "Devolve o maior entre dois n\xFAmeros.",
      "descricao": "Atalho para a decis\xE3o \`se a > b entao ... senao ...\`. Aprenda primeiro a escrever essa decis\xE3o: ela \xE9 a base de problemas como \\"encontrar o maior de um vetor\\".",
      "funcionalidades": [
        "Aceita inteiros e reais (resultado real se algum for real)."
      ],
      "exemplo": {
        "codigo": "escreva maximo(3, 9)",
        "explicacao": "Mostra 9."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois valores s\xE3o comparados e o maior \xE9 devolvido.",
      "conceito": "Fun\xE7\xF5es matem\xE1ticas e compara\xE7\xE3o.",
      "errosComuns": [
        {
          "erro": "Usar \`maximo\` com mais de dois argumentos.",
          "tipoErro": "semantico",
          "dica": "Ela compara apenas dois valores. Aninhe: \`maximo(a, maximo(b, c))\`."
        }
      ],
      "equivalentes": {
        "c": "(a > b) ? a : b",
        "pascal": "max(a, b)   // unit Math"
      },
      "relacionados": [
        "minimo",
        "maior",
        "se"
      ],
      "snippets": []
    },
    {
      "id": "minimo",
      "nome": "MINIMO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "v2",
      "tokens": [
        {
          "token": "minimo",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "minimo(a, b)",
      "resumo": "Devolve o menor entre dois n\xFAmeros.",
      "descricao": "Atalho para a decis\xE3o \`se a < b entao ... senao ...\`.",
      "funcionalidades": [
        "Aceita inteiros e reais (resultado real se algum for real)."
      ],
      "exemplo": {
        "codigo": "escreva minimo(3, 9)",
        "explicacao": "Mostra 3."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os dois valores s\xE3o comparados e o menor \xE9 devolvido.",
      "conceito": "Fun\xE7\xF5es matem\xE1ticas e compara\xE7\xE3o.",
      "errosComuns": [
        {
          "erro": "Confundir \`minimo\` com \`maximo\`.",
          "tipoErro": "logico",
          "dica": "Leia o nome da fun\xE7\xE3o em voz alta e confira se ela faz o que o problema pede."
        }
      ],
      "equivalentes": {
        "c": "(a < b) ? a : b",
        "pascal": "min(a, b)   // unit Math"
      },
      "relacionados": [
        "maximo",
        "menor",
        "se"
      ],
      "snippets": []
    },
    {
      "id": "aleatorio",
      "nome": "ALEATORIO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "v2",
      "tokens": [
        {
          "token": "aleatorio",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "aleatorio(minimo, maximo)   // resulta em inteiro",
      "resumo": "Sorteia um n\xFAmero inteiro entre dois limites, ambos inclu\xEDdos.",
      "descricao": "Cada chamada pode devolver um valor diferente: \`aleatorio(1, 6)\` simula um dado. \xDAtil para jogos e simula\xE7\xF5es. Em testes autom\xE1ticos e exerc\xEDcios corrigidos pelo sistema, o sorteio usa uma semente fixa para que o resultado seja previs\xEDvel.",
      "funcionalidades": [
        "Sorteio uniforme entre \`minimo\` e \`maximo\`, inclusive."
      ],
      "exemplo": {
        "codigo": "inteiro dado\\ndado <- aleatorio(1, 6)\\nescreva \\"Voc\xEA tirou \\", dado",
        "explicacao": "Simula o lan\xE7amento de um dado."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Um n\xFAmero inteiro \xE9 sorteado dentro da faixa informada.",
      "conceito": "Aleatoriedade e simula\xE7\xE3o.",
      "errosComuns": [
        {
          "erro": "Informar os limites em ordem invertida: \`aleatorio(6, 1)\`.",
          "tipoErro": "logico",
          "dica": "O menor valor vem primeiro."
        },
        {
          "erro": "Chamar \`aleatorio\` duas vezes esperando o mesmo n\xFAmero.",
          "tipoErro": "conceitual",
          "dica": "Cada chamada sorteia um novo valor. Guarde o resultado em uma vari\xE1vel se precisar reutiliz\xE1-lo."
        }
      ],
      "equivalentes": {
        "c": "rand() % (max - min + 1) + min",
        "pascal": "random(max - min + 1) + min"
      },
      "relacionados": [
        "inteiro"
      ],
      "snippets": []
    },
    {
      "id": "tamanho",
      "nome": "TAMANHO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "mvp",
      "tokens": [
        {
          "token": "tamanho",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "tamanho(texto)\\ntamanho(vetor)\\ntamanho(matriz)   // resulta em inteiro",
      "resumo": "Informa quantos caracteres tem um texto ou quantas posi\xE7\xF5es tem um vetor.",
      "descricao": "Para um texto, devolve a quantidade de caracteres (espa\xE7os inclu\xEDdos). Para um vetor, a quantidade de posi\xE7\xF5es. Para uma matriz, o n\xFAmero de linhas; o de colunas \xE9 \`tamanho(m[0])\`. A \xFAltima posi\xE7\xE3o v\xE1lida \xE9 sempre \`tamanho - 1\`.",
      "funcionalidades": [
        "Percorrer um texto: \`para i de 0 ate tamanho(t) - 1\`.",
        "Percorrer um vetor sem fixar o tamanho no la\xE7o.",
        "Calcular m\xE9dias: \`soma / tamanho(notas)\`."
      ],
      "exemplo": {
        "codigo": "texto palavra <- \\"algoritmo\\"\\nescreva tamanho(palavra)",
        "explicacao": "Mostra 9."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O computador conta os elementos e devolve a quantidade.",
      "conceito": "Tamanho de estruturas de dados.",
      "errosComuns": [
        {
          "erro": "Usar \`tamanho(v)\` como \xFAltimo \xEDndice.",
          "tipoErro": "logico",
          "dica": "O \xFAltimo \xEDndice \xE9 \`tamanho(v) - 1\`, porque as posi\xE7\xF5es come\xE7am em 0."
        },
        {
          "erro": "Usar \`tamanho\` com um n\xFAmero: \`tamanho(123)\`.",
          "tipoErro": "semantico",
          "dica": "S\xF3 se mede o tamanho de textos, vetores e matrizes. Para contar d\xEDgitos, converta com \`como_texto\`."
        }
      ],
      "equivalentes": {
        "c": "strlen(texto)   // #include <string.h>",
        "pascal": "length(texto)"
      },
      "relacionados": [
        "vetor",
        "matriz",
        "texto",
        "para"
      ],
      "snippets": [
        {
          "rotulo": "tamanho",
          "texto": "tamanho(\${1:x})"
        }
      ]
    },
    {
      "id": "maiusculo",
      "nome": "MAIUSCULO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "mvp",
      "tokens": [
        {
          "token": "maiusculo",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "maiusculo(texto)   // resulta em texto",
      "resumo": "Devolve o texto com todas as letras em mai\xFAsculas.",
      "descricao": "\`maiusculo(\\"Ana\\")\` vale \\"ANA\\". \xDAtil para comparar textos sem se preocupar com mai\xFAsculas e min\xFAsculas. O texto original n\xE3o \xE9 alterado: a fun\xE7\xE3o devolve uma nova vers\xE3o.",
      "funcionalidades": [
        "Comparar respostas sem diferenciar mai\xFAsculas: \`maiusculo(resp) = \\"SIM\\"\`."
      ],
      "exemplo": {
        "codigo": "texto resp\\nleia resp\\nse maiusculo(resp) = \\"SIM\\" entao\\n    escreva \\"Confirmado\\"\\nfimse",
        "explicacao": "Aceita \\"sim\\", \\"Sim\\" ou \\"SIM\\"."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Uma c\xF3pia do texto, com as letras mai\xFAsculas, \xE9 devolvida.",
      "conceito": "Manipula\xE7\xE3o de texto.",
      "errosComuns": [
        {
          "erro": "Chamar \`maiusculo(nome)\` esperando que \`nome\` mude.",
          "tipoErro": "conceitual",
          "dica": "A fun\xE7\xE3o devolve um novo texto. Guarde: \`nome <- maiusculo(nome)\`."
        }
      ],
      "equivalentes": {
        "c": "toupper(c)   // por caractere, #include <ctype.h>",
        "pascal": "upcase(c)   // ou uppercase(s)"
      },
      "relacionados": [
        "minusculo",
        "texto",
        "igual"
      ],
      "snippets": []
    },
    {
      "id": "minusculo",
      "nome": "MINUSCULO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 3,
      "nivelNome": "Dev Ninja",
      "status": "mvp",
      "tokens": [
        {
          "token": "minusculo",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "minusculo(texto)   // resulta em texto",
      "resumo": "Devolve o texto com todas as letras em min\xFAsculas.",
      "descricao": "\`minusculo(\\"ANA\\")\` vale \\"ana\\". O texto original n\xE3o \xE9 alterado.",
      "funcionalidades": [
        "Comparar textos sem diferenciar mai\xFAsculas de min\xFAsculas."
      ],
      "exemplo": {
        "codigo": "escreva minusculo(\\"ALGORITMO\\")",
        "explicacao": "Mostra algoritmo."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Uma c\xF3pia do texto, com as letras min\xFAsculas, \xE9 devolvida.",
      "conceito": "Manipula\xE7\xE3o de texto.",
      "errosComuns": [
        {
          "erro": "Comparar a vers\xE3o min\xFAscula com um texto que tem mai\xFAsculas: \`minusculo(r) = \\"SIM\\"\`.",
          "tipoErro": "logico",
          "dica": "Compare com o texto j\xE1 em min\xFAsculas: \`\\"sim\\"\`."
        }
      ],
      "equivalentes": {
        "c": "tolower(c)   // por caractere, #include <ctype.h>",
        "pascal": "lowercase(s)"
      },
      "relacionados": [
        "maiusculo",
        "texto"
      ],
      "snippets": []
    },
    {
      "id": "posicao",
      "nome": "POSICAO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 4,
      "nivelNome": "Dev Samurai",
      "status": "v2",
      "tokens": [
        {
          "token": "posicao",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "posicao(texto, trecho)   // resulta em inteiro",
      "resumo": "Informa onde um trecho aparece dentro de um texto.",
      "descricao": "Devolve a posi\xE7\xE3o (a partir de 0) da primeira ocorr\xEAncia de \`trecho\` em \`texto\`, ou -1 se o trecho n\xE3o existir. Em todas as fun\xE7\xF5es de texto do COMPO, o texto vem primeiro.",
      "funcionalidades": [
        "Busca dentro de textos.",
        "-1 indica \\"n\xE3o encontrado\\"."
      ],
      "exemplo": {
        "codigo": "escreva posicao(\\"banana\\", \\"nan\\")\\nescreva posicao(\\"banana\\", \\"x\\")",
        "explicacao": "Mostra 2 e -1."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O texto \xE9 percorrido at\xE9 achar o trecho; a posi\xE7\xE3o inicial \xE9 devolvida.",
      "conceito": "Busca em texto.",
      "errosComuns": [
        {
          "erro": "Inverter os argumentos: \`posicao(\\"nan\\", \\"banana\\")\`.",
          "tipoErro": "logico",
          "dica": "O texto onde se procura vem primeiro; o trecho procurado, depois."
        },
        {
          "erro": "N\xE3o tratar o resultado -1.",
          "tipoErro": "estrategia",
          "dica": "Teste \`se posicao(...) != -1 entao\` antes de usar a posi\xE7\xE3o."
        }
      ],
      "equivalentes": {
        "c": "strstr(texto, trecho)",
        "pascal": "pos(trecho, texto)   // 1-based"
      },
      "relacionados": [
        "copia",
        "tamanho",
        "texto"
      ],
      "snippets": []
    },
    {
      "id": "copia",
      "nome": "COPIA",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 4,
      "nivelNome": "Dev Samurai",
      "status": "v2",
      "tokens": [
        {
          "token": "copia",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "copia(texto, inicio, quantidade)   // resulta em texto",
      "resumo": "Extrai um peda\xE7o de um texto.",
      "descricao": "Devolve \`quantidade\` caracteres de \`texto\`, a partir da posi\xE7\xE3o \`inicio\` (contada a partir de 0). \`copia(\\"algoritmo\\", 0, 4)\` vale \\"algo\\".",
      "funcionalidades": [
        "Separar partes de textos (prefixos, sufixos, trechos)."
      ],
      "exemplo": {
        "codigo": "escreva copia(\\"algoritmo\\", 0, 4)\\nescreva copia(\\"algoritmo\\", 4, 5)",
        "explicacao": "Mostra algo e ritmo."
      },
      "exemplosExtras": [],
      "oQueAcontece": "Os caracteres do trecho s\xE3o copiados para um novo texto.",
      "conceito": "Manipula\xE7\xE3o de texto.",
      "errosComuns": [
        {
          "erro": "Contar a partir de 1.",
          "tipoErro": "logico",
          "dica": "A primeira posi\xE7\xE3o do texto \xE9 0."
        },
        {
          "erro": "Pedir mais caracteres do que o texto possui.",
          "tipoErro": "logico",
          "dica": "Confira \`inicio + quantidade <= tamanho(texto)\`."
        }
      ],
      "equivalentes": {
        "c": "strncpy(destino, texto + inicio, quantidade)",
        "pascal": "copy(texto, inicio, quantidade)   // 1-based"
      },
      "relacionados": [
        "posicao",
        "tamanho",
        "texto"
      ],
      "snippets": []
    },
    {
      "id": "como-inteiro",
      "nome": "COMO_INTEIRO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "como_inteiro",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "como_inteiro(valor)   // resulta em inteiro",
      "resumo": "Converte um texto (ou um real) em n\xFAmero inteiro.",
      "descricao": "\`como_inteiro(\\"42\\")\` vale 42. Para um real, descarta a parte decimal (como \`trunca\`). Se o texto n\xE3o representar um inteiro (por exemplo, \\"abc\\"), ocorre um erro de execu\xE7\xE3o explicativo.",
      "funcionalidades": [
        "Transforma entradas em texto em n\xFAmeros utiliz\xE1veis em c\xE1lculos."
      ],
      "exemplo": {
        "codigo": "texto digitado <- \\"42\\"\\ninteiro numero\\nnumero <- como_inteiro(digitado)\\nescreva numero + 1",
        "explicacao": "Converte \\"42\\" em 42 e mostra 43."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O texto \xE9 analisado e, se for um inteiro v\xE1lido, o n\xFAmero correspondente \xE9 devolvido.",
      "conceito": "Convers\xE3o de tipos.",
      "errosComuns": [
        {
          "erro": "Converter um texto que n\xE3o \xE9 n\xFAmero.",
          "tipoErro": "semantico",
          "dica": "S\xF3 converta textos formados por d\xEDgitos (com sinal opcional)."
        },
        {
          "erro": "Converter \\"3.5\\" esperando 3.",
          "tipoErro": "logico",
          "dica": "O texto \\"3.5\\" n\xE3o \xE9 um inteiro. Use \`como_real\` e depois \`trunca\`."
        }
      ],
      "equivalentes": {
        "c": "atoi(texto)   // #include <stdlib.h>",
        "pascal": "strtoint(texto)   // ou val(texto, n, erro)"
      },
      "relacionados": [
        "como-real",
        "como-texto",
        "trunca",
        "texto"
      ],
      "snippets": []
    },
    {
      "id": "como-real",
      "nome": "COMO_REAL",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "como_real",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "como_real(valor)   // resulta em real",
      "resumo": "Converte um texto (ou um inteiro) em n\xFAmero real.",
      "descricao": "\`como_real(\\"3.5\\")\` vale 3.5 (a v\xEDrgula decimal tamb\xE9m \xE9 aceita no texto: \\"3,5\\"). Para um inteiro, apenas muda o tipo. Texto inv\xE1lido gera um erro de execu\xE7\xE3o explicativo.",
      "funcionalidades": [
        "Transforma textos em n\xFAmeros com casas decimais."
      ],
      "exemplo": {
        "codigo": "real preco\\npreco <- como_real(\\"19,90\\")\\nescreva preco * 2",
        "explicacao": "Mostra 39.8."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O texto \xE9 analisado e o n\xFAmero real correspondente \xE9 devolvido.",
      "conceito": "Convers\xE3o de tipos.",
      "errosComuns": [
        {
          "erro": "Converter um texto com s\xEDmbolos, como \\"R$ 19,90\\".",
          "tipoErro": "semantico",
          "dica": "O texto deve conter s\xF3 o n\xFAmero. Remova os s\xEDmbolos antes de converter."
        }
      ],
      "equivalentes": {
        "c": "atof(texto)   // #include <stdlib.h>",
        "pascal": "strtofloat(texto)"
      },
      "relacionados": [
        "como-inteiro",
        "como-texto",
        "real"
      ],
      "snippets": []
    },
    {
      "id": "como-texto",
      "nome": "COMO_TEXTO",
      "categoria": "funcoes-embutidas",
      "tipo": "funcao-embutida",
      "nivel": 2,
      "nivelNome": "Codificador",
      "status": "mvp",
      "tokens": [
        {
          "token": "como_texto",
          "papel": "funcao",
          "aliases": []
        }
      ],
      "sintaxe": "como_texto(valor)   // resulta em texto",
      "resumo": "Converte um n\xFAmero, caractere ou valor l\xF3gico em texto.",
      "descricao": "\`como_texto(42)\` vale \\"42\\". Permite juntar n\xFAmeros a textos com \`+\` e contar d\xEDgitos com \`tamanho\`. Um l\xF3gico vira \\"verdadeiro\\" ou \\"falso\\".",
      "funcionalidades": [
        "Montar mensagens: \`\\"Total: \\" + como_texto(total)\`.",
        "Contar os d\xEDgitos de um n\xFAmero: \`tamanho(como_texto(n))\`."
      ],
      "exemplo": {
        "codigo": "inteiro idade <- 17\\nescreva \\"Idade: \\" + como_texto(idade)",
        "explicacao": "O n\xFAmero 17 vira o texto \\"17\\" e pode ser juntado \xE0 mensagem: Idade: 17."
      },
      "exemplosExtras": [],
      "oQueAcontece": "O valor \xE9 escrito como sequ\xEAncia de caracteres.",
      "conceito": "Convers\xE3o de tipos.",
      "errosComuns": [
        {
          "erro": "Converter para texto e depois tentar fazer contas com o resultado.",
          "tipoErro": "conceitual",
          "dica": "Texto n\xE3o entra em c\xE1lculos: \\"2\\" + \\"3\\" junta os textos. Converta de volta com \`como_inteiro\`."
        },
        {
          "erro": "Esquecer a convers\xE3o ao juntar n\xFAmero e texto com \`+\`.",
          "tipoErro": "semantico",
          "dica": "Use \`como_texto(n)\` ou separe os itens com v\xEDrgula no \`escreva\`."
        }
      ],
      "equivalentes": {
        "c": "sprintf(destino, \\"%d\\", n)",
        "pascal": "inttostr(n)"
      },
      "relacionados": [
        "como-inteiro",
        "como-real",
        "soma",
        "escreva"
      ],
      "snippets": []
    }
  ],
  "indice": {
    "porToken": {
      "algoritmo": [
        {
          "id": "algoritmo",
          "papel": "cabecalho",
          "forma": "algoritmo",
          "canonico": "algoritmo"
        }
      ],
      "inicio": [
        {
          "id": "inicio-fim",
          "papel": "abre",
          "forma": "inicio",
          "canonico": "inicio"
        }
      ],
      "fim": [
        {
          "id": "inicio-fim",
          "papel": "fecha",
          "forma": "fim",
          "canonico": "fim"
        }
      ],
      "//": [
        {
          "id": "comentario",
          "papel": "comentario",
          "forma": "//",
          "canonico": "//"
        }
      ],
      "/*": [
        {
          "id": "comentario",
          "papel": "abre",
          "forma": "/*",
          "canonico": "/*"
        }
      ],
      "*/": [
        {
          "id": "comentario",
          "papel": "fecha",
          "forma": "*/",
          "canonico": "*/"
        }
      ],
      "leia": [
        {
          "id": "leia",
          "papel": "comando",
          "forma": "leia",
          "canonico": "leia"
        }
      ],
      "escreva": [
        {
          "id": "escreva",
          "papel": "comando",
          "forma": "escreva",
          "canonico": "escreva"
        }
      ],
      "escreva_sem_quebra": [
        {
          "id": "escreva-sem-quebra",
          "papel": "comando",
          "forma": "escreva_sem_quebra",
          "canonico": "escreva_sem_quebra"
        }
      ],
      "inteiro": [
        {
          "id": "inteiro",
          "papel": "tipo",
          "forma": "inteiro",
          "canonico": "inteiro"
        }
      ],
      "real": [
        {
          "id": "real",
          "papel": "tipo",
          "forma": "real",
          "canonico": "real"
        }
      ],
      "texto": [
        {
          "id": "texto",
          "papel": "tipo",
          "forma": "texto",
          "canonico": "texto"
        }
      ],
      "caractere": [
        {
          "id": "caractere",
          "papel": "tipo",
          "forma": "caractere",
          "canonico": "caractere"
        }
      ],
      "logico": [
        {
          "id": "logico",
          "papel": "tipo",
          "forma": "logico",
          "canonico": "logico"
        }
      ],
      "<-": [
        {
          "id": "atribuicao",
          "papel": "operador",
          "forma": "<-",
          "canonico": "<-"
        }
      ],
      ":=": [
        {
          "id": "atribuicao",
          "papel": "operador",
          "forma": ":=",
          "canonico": "<-"
        }
      ],
      "constante": [
        {
          "id": "constante",
          "papel": "modificador",
          "forma": "constante",
          "canonico": "constante"
        }
      ],
      "verdadeiro": [
        {
          "id": "literal-logico",
          "papel": "literal",
          "forma": "verdadeiro",
          "canonico": "verdadeiro"
        }
      ],
      "falso": [
        {
          "id": "literal-logico",
          "papel": "literal",
          "forma": "falso",
          "canonico": "falso"
        }
      ],
      "+": [
        {
          "id": "soma",
          "papel": "operador",
          "forma": "+",
          "canonico": "+"
        }
      ],
      "-": [
        {
          "id": "subtracao",
          "papel": "operador",
          "forma": "-",
          "canonico": "-"
        }
      ],
      "*": [
        {
          "id": "multiplicacao",
          "papel": "operador",
          "forma": "*",
          "canonico": "*"
        }
      ],
      "/": [
        {
          "id": "divisao",
          "papel": "operador",
          "forma": "/",
          "canonico": "/"
        }
      ],
      "%": [
        {
          "id": "resto",
          "papel": "operador",
          "forma": "%",
          "canonico": "%"
        }
      ],
      "mod": [
        {
          "id": "resto",
          "papel": "operador",
          "forma": "mod",
          "canonico": "%"
        }
      ],
      "^": [
        {
          "id": "potencia",
          "papel": "operador",
          "forma": "^",
          "canonico": "^"
        }
      ],
      "div": [
        {
          "id": "divisao-inteira",
          "papel": "operador",
          "forma": "div",
          "canonico": "div"
        }
      ],
      "=": [
        {
          "id": "igual",
          "papel": "operador",
          "forma": "=",
          "canonico": "="
        }
      ],
      "!=": [
        {
          "id": "diferente",
          "papel": "operador",
          "forma": "!=",
          "canonico": "!="
        }
      ],
      "<>": [
        {
          "id": "diferente",
          "papel": "operador",
          "forma": "<>",
          "canonico": "!="
        }
      ],
      "<": [
        {
          "id": "menor",
          "papel": "operador",
          "forma": "<",
          "canonico": "<"
        }
      ],
      ">": [
        {
          "id": "maior",
          "papel": "operador",
          "forma": ">",
          "canonico": ">"
        }
      ],
      "<=": [
        {
          "id": "menor-igual",
          "papel": "operador",
          "forma": "<=",
          "canonico": "<="
        }
      ],
      ">=": [
        {
          "id": "maior-igual",
          "papel": "operador",
          "forma": ">=",
          "canonico": ">="
        }
      ],
      "e": [
        {
          "id": "e",
          "papel": "operador",
          "forma": "e",
          "canonico": "e"
        }
      ],
      "ou": [
        {
          "id": "ou",
          "papel": "operador",
          "forma": "ou",
          "canonico": "ou"
        }
      ],
      "nao": [
        {
          "id": "nao",
          "papel": "operador",
          "forma": "nao",
          "canonico": "nao"
        }
      ],
      "(": [
        {
          "id": "parenteses",
          "papel": "abre",
          "forma": "(",
          "canonico": "("
        }
      ],
      ")": [
        {
          "id": "parenteses",
          "papel": "fecha",
          "forma": ")",
          "canonico": ")"
        }
      ],
      ",": [
        {
          "id": "virgula",
          "papel": "delimitador",
          "forma": ",",
          "canonico": ","
        }
      ],
      "se": [
        {
          "id": "se",
          "papel": "abre",
          "forma": "se",
          "canonico": "se"
        }
      ],
      "entao": [
        {
          "id": "se",
          "papel": "intermediario",
          "forma": "entao",
          "canonico": "entao"
        }
      ],
      "senao": [
        {
          "id": "se",
          "papel": "intermediario",
          "forma": "senao",
          "canonico": "senao"
        }
      ],
      "fimse": [
        {
          "id": "se",
          "papel": "fecha",
          "forma": "fimse",
          "canonico": "fimse"
        }
      ],
      "escolha": [
        {
          "id": "escolha",
          "papel": "abre",
          "forma": "escolha",
          "canonico": "escolha"
        }
      ],
      "caso": [
        {
          "id": "escolha",
          "papel": "intermediario",
          "forma": "caso",
          "canonico": "caso"
        }
      ],
      "outrocaso": [
        {
          "id": "escolha",
          "papel": "intermediario",
          "forma": "outrocaso",
          "canonico": "outrocaso"
        }
      ],
      "fimescolha": [
        {
          "id": "escolha",
          "papel": "fecha",
          "forma": "fimescolha",
          "canonico": "fimescolha"
        }
      ],
      "enquanto": [
        {
          "id": "enquanto",
          "papel": "abre",
          "forma": "enquanto",
          "canonico": "enquanto"
        }
      ],
      "faca": [
        {
          "id": "enquanto",
          "papel": "intermediario",
          "forma": "faca",
          "canonico": "faca"
        },
        {
          "id": "para",
          "papel": "intermediario",
          "forma": "faca",
          "canonico": "faca"
        }
      ],
      "fimenquanto": [
        {
          "id": "enquanto",
          "papel": "fecha",
          "forma": "fimenquanto",
          "canonico": "fimenquanto"
        }
      ],
      "para": [
        {
          "id": "para",
          "papel": "abre",
          "forma": "para",
          "canonico": "para"
        }
      ],
      "de": [
        {
          "id": "para",
          "papel": "intermediario",
          "forma": "de",
          "canonico": "de"
        }
      ],
      "ate": [
        {
          "id": "para",
          "papel": "intermediario",
          "forma": "ate",
          "canonico": "ate"
        },
        {
          "id": "repita",
          "papel": "fecha",
          "forma": "ate",
          "canonico": "ate"
        }
      ],
      "passo": [
        {
          "id": "para",
          "papel": "intermediario",
          "forma": "passo",
          "canonico": "passo"
        }
      ],
      "fimpara": [
        {
          "id": "para",
          "papel": "fecha",
          "forma": "fimpara",
          "canonico": "fimpara"
        }
      ],
      "repita": [
        {
          "id": "repita",
          "papel": "abre",
          "forma": "repita",
          "canonico": "repita"
        }
      ],
      "interrompa": [
        {
          "id": "interrompa",
          "papel": "comando",
          "forma": "interrompa",
          "canonico": "interrompa"
        }
      ],
      "continue": [
        {
          "id": "continue",
          "papel": "comando",
          "forma": "continue",
          "canonico": "continue"
        }
      ],
      "[": [
        {
          "id": "vetor",
          "papel": "abre",
          "forma": "[",
          "canonico": "["
        }
      ],
      "]": [
        {
          "id": "vetor",
          "papel": "fecha",
          "forma": "]",
          "canonico": "]"
        }
      ],
      "{": [
        {
          "id": "vetor-literal",
          "papel": "abre",
          "forma": "{",
          "canonico": "{"
        }
      ],
      "}": [
        {
          "id": "vetor-literal",
          "papel": "fecha",
          "forma": "}",
          "canonico": "}"
        }
      ],
      "funcao": [
        {
          "id": "funcao",
          "papel": "abre",
          "forma": "funcao",
          "canonico": "funcao"
        }
      ],
      "fimfuncao": [
        {
          "id": "funcao",
          "papel": "fecha",
          "forma": "fimfuncao",
          "canonico": "fimfuncao"
        }
      ],
      "procedimento": [
        {
          "id": "procedimento",
          "papel": "abre",
          "forma": "procedimento",
          "canonico": "procedimento"
        }
      ],
      "fimprocedimento": [
        {
          "id": "procedimento",
          "papel": "fecha",
          "forma": "fimprocedimento",
          "canonico": "fimprocedimento"
        }
      ],
      "retorne": [
        {
          "id": "retorne",
          "papel": "comando",
          "forma": "retorne",
          "canonico": "retorne"
        }
      ],
      "ref": [
        {
          "id": "ref",
          "papel": "modificador",
          "forma": "ref",
          "canonico": "ref"
        }
      ],
      "abs": [
        {
          "id": "abs",
          "papel": "funcao",
          "forma": "abs",
          "canonico": "abs"
        }
      ],
      "raiz": [
        {
          "id": "raiz",
          "papel": "funcao",
          "forma": "raiz",
          "canonico": "raiz"
        }
      ],
      "potencia": [
        {
          "id": "funcao-potencia",
          "papel": "funcao",
          "forma": "potencia",
          "canonico": "potencia"
        }
      ],
      "arredonda": [
        {
          "id": "arredonda",
          "papel": "funcao",
          "forma": "arredonda",
          "canonico": "arredonda"
        }
      ],
      "trunca": [
        {
          "id": "trunca",
          "papel": "funcao",
          "forma": "trunca",
          "canonico": "trunca"
        }
      ],
      "piso": [
        {
          "id": "piso",
          "papel": "funcao",
          "forma": "piso",
          "canonico": "piso"
        }
      ],
      "teto": [
        {
          "id": "teto",
          "papel": "funcao",
          "forma": "teto",
          "canonico": "teto"
        }
      ],
      "maximo": [
        {
          "id": "maximo",
          "papel": "funcao",
          "forma": "maximo",
          "canonico": "maximo"
        }
      ],
      "minimo": [
        {
          "id": "minimo",
          "papel": "funcao",
          "forma": "minimo",
          "canonico": "minimo"
        }
      ],
      "aleatorio": [
        {
          "id": "aleatorio",
          "papel": "funcao",
          "forma": "aleatorio",
          "canonico": "aleatorio"
        }
      ],
      "tamanho": [
        {
          "id": "tamanho",
          "papel": "funcao",
          "forma": "tamanho",
          "canonico": "tamanho"
        }
      ],
      "maiusculo": [
        {
          "id": "maiusculo",
          "papel": "funcao",
          "forma": "maiusculo",
          "canonico": "maiusculo"
        }
      ],
      "minusculo": [
        {
          "id": "minusculo",
          "papel": "funcao",
          "forma": "minusculo",
          "canonico": "minusculo"
        }
      ],
      "posicao": [
        {
          "id": "posicao",
          "papel": "funcao",
          "forma": "posicao",
          "canonico": "posicao"
        }
      ],
      "copia": [
        {
          "id": "copia",
          "papel": "funcao",
          "forma": "copia",
          "canonico": "copia"
        }
      ],
      "como_inteiro": [
        {
          "id": "como-inteiro",
          "papel": "funcao",
          "forma": "como_inteiro",
          "canonico": "como_inteiro"
        }
      ],
      "como_real": [
        {
          "id": "como-real",
          "papel": "funcao",
          "forma": "como_real",
          "canonico": "como_real"
        }
      ],
      "como_texto": [
        {
          "id": "como-texto",
          "papel": "funcao",
          "forma": "como_texto",
          "canonico": "como_texto"
        }
      ]
    },
    "porCategoria": {
      "estrutura": [
        "algoritmo",
        "inicio-fim",
        "comentario"
      ],
      "entrada-saida": [
        "leia",
        "escreva",
        "escreva-sem-quebra"
      ],
      "tipos-de-dados": [
        "inteiro",
        "real",
        "texto",
        "caractere",
        "logico"
      ],
      "variaveis-constantes": [
        "declaracao-variavel",
        "atribuicao",
        "constante"
      ],
      "literais": [
        "literal-numerico",
        "literal-texto",
        "literal-caractere",
        "literal-logico"
      ],
      "operadores-aritmeticos": [
        "soma",
        "subtracao",
        "multiplicacao",
        "divisao",
        "resto",
        "potencia",
        "divisao-inteira"
      ],
      "operadores-relacionais": [
        "igual",
        "diferente",
        "menor",
        "maior",
        "menor-igual",
        "maior-igual"
      ],
      "operadores-logicos": [
        "e",
        "ou",
        "nao"
      ],
      "delimitadores": [
        "parenteses",
        "virgula"
      ],
      "condicionais": [
        "se",
        "escolha"
      ],
      "repeticao": [
        "enquanto",
        "para",
        "repita",
        "interrompa",
        "continue"
      ],
      "vetores-matrizes": [
        "vetor",
        "matriz",
        "vetor-literal"
      ],
      "modularizacao": [
        "funcao",
        "procedimento",
        "retorne",
        "chamada-subprograma",
        "ref"
      ],
      "funcoes-embutidas": [
        "abs",
        "raiz",
        "funcao-potencia",
        "arredonda",
        "trunca",
        "piso",
        "teto",
        "maximo",
        "minimo",
        "aleatorio",
        "tamanho",
        "maiusculo",
        "minusculo",
        "posicao",
        "copia",
        "como-inteiro",
        "como-real",
        "como-texto"
      ]
    },
    "porNivel": {
      "1": [
        "algoritmo",
        "inicio-fim",
        "comentario",
        "leia",
        "escreva",
        "inteiro",
        "real",
        "texto",
        "caractere",
        "logico",
        "declaracao-variavel",
        "atribuicao",
        "constante",
        "literal-numerico",
        "literal-texto",
        "literal-caractere",
        "literal-logico",
        "soma",
        "subtracao",
        "multiplicacao",
        "divisao",
        "resto",
        "potencia",
        "divisao-inteira",
        "parenteses",
        "virgula"
      ],
      "2": [
        "igual",
        "diferente",
        "menor",
        "maior",
        "menor-igual",
        "maior-igual",
        "e",
        "ou",
        "nao",
        "se",
        "escolha",
        "abs",
        "raiz",
        "funcao-potencia",
        "arredonda",
        "trunca",
        "como-inteiro",
        "como-real",
        "como-texto"
      ],
      "3": [
        "escreva-sem-quebra",
        "enquanto",
        "para",
        "repita",
        "interrompa",
        "continue",
        "piso",
        "teto",
        "maximo",
        "minimo",
        "aleatorio",
        "tamanho",
        "maiusculo",
        "minusculo"
      ],
      "4": [
        "vetor",
        "matriz",
        "vetor-literal",
        "funcao",
        "procedimento",
        "retorne",
        "chamada-subprograma",
        "posicao",
        "copia"
      ],
      "5": [
        "ref"
      ]
    }
  },
  "autocomplete": [
    {
      "detalhe": "D\xE1 um nome ao algoritmo. \xC9 um cabe\xE7alho opcional, apenas informativo.",
      "entradaId": "algoritmo",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "algoritmo (esqueleto completo)",
      "categoria": "snippet",
      "insertText": "algoritmo \\"\${1:nome do algoritmo}\\"\\n\\ninicio\\n    $0\\nfim",
      "eSnippet": true
    },
    {
      "detalhe": "D\xE1 um nome ao algoritmo. \xC9 um cabe\xE7alho opcional, apenas informativo.",
      "entradaId": "algoritmo",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "algoritmo",
      "categoria": "palavra-chave",
      "insertText": "algoritmo",
      "eSnippet": false
    },
    {
      "detalhe": "Delimita o bloco principal: onde o algoritmo come\xE7a e onde termina.",
      "entradaId": "inicio-fim",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "inicio ... fim",
      "categoria": "snippet",
      "insertText": "inicio\\n    $0\\nfim",
      "eSnippet": true
    },
    {
      "detalhe": "Delimita o bloco principal: onde o algoritmo come\xE7a e onde termina.",
      "entradaId": "inicio-fim",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "inicio",
      "categoria": "palavra-chave",
      "insertText": "inicio",
      "eSnippet": false
    },
    {
      "detalhe": "Delimita o bloco principal: onde o algoritmo come\xE7a e onde termina.",
      "entradaId": "inicio-fim",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "fim",
      "categoria": "palavra-chave",
      "insertText": "fim",
      "eSnippet": false
    },
    {
      "detalhe": "Recebe um valor digitado pelo usu\xE1rio e o guarda em uma vari\xE1vel.",
      "entradaId": "leia",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "leia",
      "categoria": "palavra-chave",
      "insertText": "leia \${1:variavel}",
      "eSnippet": true
    },
    {
      "detalhe": "Mostra valores na tela e passa para a linha seguinte.",
      "entradaId": "escreva",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "escreva",
      "categoria": "palavra-chave",
      "insertText": "escreva \${1:\\"texto\\"}",
      "eSnippet": true
    },
    {
      "detalhe": "Mostra valores na tela sem passar para a linha seguinte.",
      "entradaId": "escreva-sem-quebra",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "escreva_sem_quebra",
      "categoria": "palavra-chave",
      "insertText": "escreva_sem_quebra",
      "eSnippet": false
    },
    {
      "detalhe": "N\xFAmeros inteiros, sem parte decimal.",
      "entradaId": "inteiro",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "inteiro",
      "categoria": "tipo",
      "insertText": "inteiro \${1:nome}",
      "eSnippet": true
    },
    {
      "detalhe": "N\xFAmeros com parte decimal.",
      "entradaId": "real",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "real",
      "categoria": "tipo",
      "insertText": "real \${1:nome}",
      "eSnippet": true
    },
    {
      "detalhe": "Sequ\xEAncia de caracteres: nomes, frases, palavras.",
      "entradaId": "texto",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "texto",
      "categoria": "tipo",
      "insertText": "texto \${1:nome}",
      "eSnippet": true
    },
    {
      "detalhe": "Um \xFAnico s\xEDmbolo: uma letra, um d\xEDgito ou um sinal.",
      "entradaId": "caractere",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "caractere",
      "categoria": "tipo",
      "insertText": "caractere \${1:nome}",
      "eSnippet": true
    },
    {
      "detalhe": "Guarda apenas verdadeiro ou falso.",
      "entradaId": "logico",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "logico",
      "categoria": "tipo",
      "insertText": "logico \${1:nome}",
      "eSnippet": true
    },
    {
      "detalhe": "Guarda o resultado de uma express\xE3o em uma vari\xE1vel.",
      "entradaId": "atribuicao",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "atribui\xE7\xE3o",
      "categoria": "snippet",
      "insertText": "\${1:variavel} <- \${2:expressao}",
      "eSnippet": true
    },
    {
      "detalhe": "Um valor fixo, com nome, que n\xE3o pode mudar durante a execu\xE7\xE3o.",
      "entradaId": "constante",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "constante",
      "categoria": "palavra-chave",
      "insertText": "constante \${1:tipo} \${2:NOME} <- \${3:valor}",
      "eSnippet": true
    },
    {
      "detalhe": "Os dois \xFAnicos valores do tipo l\xF3gico.",
      "entradaId": "literal-logico",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "verdadeiro",
      "categoria": "palavra-chave",
      "insertText": "verdadeiro",
      "eSnippet": false
    },
    {
      "detalhe": "Os dois \xFAnicos valores do tipo l\xF3gico.",
      "entradaId": "literal-logico",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "falso",
      "categoria": "palavra-chave",
      "insertText": "falso",
      "eSnippet": false
    },
    {
      "detalhe": "Quociente inteiro da divis\xE3o: descarta a parte decimal.",
      "entradaId": "divisao-inteira",
      "nivel": 1,
      "status": "mvp",
      "rotulo": "div",
      "categoria": "palavra-chave",
      "insertText": "div",
      "eSnippet": false
    },
    {
      "detalhe": "Verdadeiro somente quando as duas condi\xE7\xF5es s\xE3o verdadeiras.",
      "entradaId": "e",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "e",
      "categoria": "palavra-chave",
      "insertText": "e",
      "eSnippet": false
    },
    {
      "detalhe": "Verdadeiro quando pelo menos uma das condi\xE7\xF5es \xE9 verdadeira.",
      "entradaId": "ou",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "ou",
      "categoria": "palavra-chave",
      "insertText": "ou",
      "eSnippet": false
    },
    {
      "detalhe": "Inverte um valor l\xF3gico: verdadeiro vira falso e vice-versa.",
      "entradaId": "nao",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "nao",
      "categoria": "palavra-chave",
      "insertText": "nao",
      "eSnippet": false
    },
    {
      "detalhe": "Permite que o algoritmo tome uma decis\xE3o: executa comandos apenas quando uma condi\xE7\xE3o \xE9 verdadeira.",
      "entradaId": "se",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "se ... entao",
      "categoria": "snippet",
      "insertText": "se \${1:condicao} entao\\n    $0\\nfimse",
      "eSnippet": true
    },
    {
      "detalhe": "Permite que o algoritmo tome uma decis\xE3o: executa comandos apenas quando uma condi\xE7\xE3o \xE9 verdadeira.",
      "entradaId": "se",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "se ... senao",
      "categoria": "snippet",
      "insertText": "se \${1:condicao} entao\\n    \${2}\\nsenao\\n    $0\\nfimse",
      "eSnippet": true
    },
    {
      "detalhe": "Permite que o algoritmo tome uma decis\xE3o: executa comandos apenas quando uma condi\xE7\xE3o \xE9 verdadeira.",
      "entradaId": "se",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "se",
      "categoria": "palavra-chave",
      "insertText": "se",
      "eSnippet": false
    },
    {
      "detalhe": "Permite que o algoritmo tome uma decis\xE3o: executa comandos apenas quando uma condi\xE7\xE3o \xE9 verdadeira.",
      "entradaId": "se",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "entao",
      "categoria": "palavra-chave",
      "insertText": "entao",
      "eSnippet": false
    },
    {
      "detalhe": "Permite que o algoritmo tome uma decis\xE3o: executa comandos apenas quando uma condi\xE7\xE3o \xE9 verdadeira.",
      "entradaId": "se",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "senao",
      "categoria": "palavra-chave",
      "insertText": "senao",
      "eSnippet": false
    },
    {
      "detalhe": "Permite que o algoritmo tome uma decis\xE3o: executa comandos apenas quando uma condi\xE7\xE3o \xE9 verdadeira.",
      "entradaId": "se",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "fimse",
      "categoria": "palavra-chave",
      "insertText": "fimse",
      "eSnippet": false
    },
    {
      "detalhe": "Escolhe um entre v\xE1rios caminhos conforme o valor de uma express\xE3o.",
      "entradaId": "escolha",
      "nivel": 2,
      "status": "v2",
      "rotulo": "escolha ... caso",
      "categoria": "snippet",
      "insertText": "escolha \${1:expressao}\\n    caso \${2:valor}\\n        \${3}\\n    outrocaso\\n        $0\\nfimescolha",
      "eSnippet": true
    },
    {
      "detalhe": "Escolhe um entre v\xE1rios caminhos conforme o valor de uma express\xE3o.",
      "entradaId": "escolha",
      "nivel": 2,
      "status": "v2",
      "rotulo": "escolha",
      "categoria": "palavra-chave",
      "insertText": "escolha",
      "eSnippet": false
    },
    {
      "detalhe": "Escolhe um entre v\xE1rios caminhos conforme o valor de uma express\xE3o.",
      "entradaId": "escolha",
      "nivel": 2,
      "status": "v2",
      "rotulo": "caso",
      "categoria": "palavra-chave",
      "insertText": "caso",
      "eSnippet": false
    },
    {
      "detalhe": "Escolhe um entre v\xE1rios caminhos conforme o valor de uma express\xE3o.",
      "entradaId": "escolha",
      "nivel": 2,
      "status": "v2",
      "rotulo": "outrocaso",
      "categoria": "palavra-chave",
      "insertText": "outrocaso",
      "eSnippet": false
    },
    {
      "detalhe": "Escolhe um entre v\xE1rios caminhos conforme o valor de uma express\xE3o.",
      "entradaId": "escolha",
      "nivel": 2,
      "status": "v2",
      "rotulo": "fimescolha",
      "categoria": "palavra-chave",
      "insertText": "fimescolha",
      "eSnippet": false
    },
    {
      "detalhe": "Repete um bloco enquanto a condi\xE7\xE3o for verdadeira.",
      "entradaId": "enquanto",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "enquanto ... faca",
      "categoria": "snippet",
      "insertText": "enquanto \${1:condicao} faca\\n    $0\\nfimenquanto",
      "eSnippet": true
    },
    {
      "detalhe": "Repete um bloco enquanto a condi\xE7\xE3o for verdadeira.",
      "entradaId": "enquanto",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "enquanto",
      "categoria": "palavra-chave",
      "insertText": "enquanto",
      "eSnippet": false
    },
    {
      "detalhe": "Repete um bloco enquanto a condi\xE7\xE3o for verdadeira.",
      "entradaId": "enquanto",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "faca",
      "categoria": "palavra-chave",
      "insertText": "faca",
      "eSnippet": false
    },
    {
      "detalhe": "Repete um bloco enquanto a condi\xE7\xE3o for verdadeira.",
      "entradaId": "enquanto",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "fimenquanto",
      "categoria": "palavra-chave",
      "insertText": "fimenquanto",
      "eSnippet": false
    },
    {
      "detalhe": "Repete um bloco um n\xFAmero conhecido de vezes, controlando o contador automaticamente.",
      "entradaId": "para",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "para ... de ... ate",
      "categoria": "snippet",
      "insertText": "para \${1:i} de \${2:1} ate \${3:10} faca\\n    $0\\nfimpara",
      "eSnippet": true
    },
    {
      "detalhe": "Repete um bloco um n\xFAmero conhecido de vezes, controlando o contador automaticamente.",
      "entradaId": "para",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "para ... passo",
      "categoria": "snippet",
      "insertText": "para \${1:i} de \${2:10} ate \${3:1} passo \${4:-1} faca\\n    $0\\nfimpara",
      "eSnippet": true
    },
    {
      "detalhe": "Repete um bloco um n\xFAmero conhecido de vezes, controlando o contador automaticamente.",
      "entradaId": "para",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "para",
      "categoria": "palavra-chave",
      "insertText": "para",
      "eSnippet": false
    },
    {
      "detalhe": "Repete um bloco um n\xFAmero conhecido de vezes, controlando o contador automaticamente.",
      "entradaId": "para",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "de",
      "categoria": "palavra-chave",
      "insertText": "de",
      "eSnippet": false
    },
    {
      "detalhe": "Repete um bloco um n\xFAmero conhecido de vezes, controlando o contador automaticamente.",
      "entradaId": "para",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "ate",
      "categoria": "palavra-chave",
      "insertText": "ate",
      "eSnippet": false
    },
    {
      "detalhe": "Repete um bloco um n\xFAmero conhecido de vezes, controlando o contador automaticamente.",
      "entradaId": "para",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "passo",
      "categoria": "palavra-chave",
      "insertText": "passo",
      "eSnippet": false
    },
    {
      "detalhe": "Repete um bloco um n\xFAmero conhecido de vezes, controlando o contador automaticamente.",
      "entradaId": "para",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "fimpara",
      "categoria": "palavra-chave",
      "insertText": "fimpara",
      "eSnippet": false
    },
    {
      "detalhe": "Repete um bloco at\xE9 que uma condi\xE7\xE3o se torne verdadeira; o teste \xE9 no final.",
      "entradaId": "repita",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "repita ... ate",
      "categoria": "snippet",
      "insertText": "repita\\n    $0\\nate \${1:condicao}",
      "eSnippet": true
    },
    {
      "detalhe": "Repete um bloco at\xE9 que uma condi\xE7\xE3o se torne verdadeira; o teste \xE9 no final.",
      "entradaId": "repita",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "repita",
      "categoria": "palavra-chave",
      "insertText": "repita",
      "eSnippet": false
    },
    {
      "detalhe": "Sai imediatamente da repeti\xE7\xE3o mais interna.",
      "entradaId": "interrompa",
      "nivel": 3,
      "status": "v2",
      "rotulo": "interrompa",
      "categoria": "palavra-chave",
      "insertText": "interrompa",
      "eSnippet": false
    },
    {
      "detalhe": "Pula o resto do bloco e vai para a pr\xF3xima repeti\xE7\xE3o.",
      "entradaId": "continue",
      "nivel": 3,
      "status": "v2",
      "rotulo": "continue",
      "categoria": "palavra-chave",
      "insertText": "continue",
      "eSnippet": false
    },
    {
      "detalhe": "Conjunto de valores do mesmo tipo guardados sob um \xFAnico nome e acessados por posi\xE7\xE3o.",
      "entradaId": "vetor",
      "nivel": 4,
      "status": "mvp",
      "rotulo": "vetor",
      "categoria": "snippet",
      "insertText": "\${1:inteiro} \${2:nome}[\${3:5}]",
      "eSnippet": true
    },
    {
      "detalhe": "Tabela de valores do mesmo tipo, acessados por linha e coluna.",
      "entradaId": "matriz",
      "nivel": 4,
      "status": "mvp",
      "rotulo": "matriz",
      "categoria": "snippet",
      "insertText": "\${1:inteiro} \${2:nome}[\${3:3}][\${4:3}]",
      "eSnippet": true
    },
    {
      "detalhe": "Bloco nomeado que recebe valores, faz um c\xE1lculo e devolve um resultado.",
      "entradaId": "funcao",
      "nivel": 4,
      "status": "mvp",
      "rotulo": "funcao",
      "categoria": "palavra-chave",
      "insertText": "funcao \${1:inteiro} \${2:nome}(\${3:inteiro n})\\n    $0\\n    retorne \${4:valor}\\nfimfuncao",
      "eSnippet": true
    },
    {
      "detalhe": "Bloco nomeado que recebe valores, faz um c\xE1lculo e devolve um resultado.",
      "entradaId": "funcao",
      "nivel": 4,
      "status": "mvp",
      "rotulo": "fimfuncao",
      "categoria": "palavra-chave",
      "insertText": "fimfuncao",
      "eSnippet": false
    },
    {
      "detalhe": "Bloco nomeado que executa uma tarefa, sem devolver valor.",
      "entradaId": "procedimento",
      "nivel": 4,
      "status": "mvp",
      "rotulo": "procedimento",
      "categoria": "palavra-chave",
      "insertText": "procedimento \${1:nome}(\${2:texto t})\\n    $0\\nfimprocedimento",
      "eSnippet": true
    },
    {
      "detalhe": "Bloco nomeado que executa uma tarefa, sem devolver valor.",
      "entradaId": "procedimento",
      "nivel": 4,
      "status": "mvp",
      "rotulo": "fimprocedimento",
      "categoria": "palavra-chave",
      "insertText": "fimprocedimento",
      "eSnippet": false
    },
    {
      "detalhe": "Encerra a fun\xE7\xE3o e devolve um valor a quem a chamou.",
      "entradaId": "retorne",
      "nivel": 4,
      "status": "mvp",
      "rotulo": "retorne",
      "categoria": "palavra-chave",
      "insertText": "retorne \${1:valor}",
      "eSnippet": true
    },
    {
      "detalhe": "Faz o par\xE2metro representar a pr\xF3pria vari\xE1vel de quem chamou, e n\xE3o uma c\xF3pia.",
      "entradaId": "ref",
      "nivel": 5,
      "status": "v2",
      "rotulo": "ref",
      "categoria": "palavra-chave",
      "insertText": "ref",
      "eSnippet": false
    },
    {
      "detalhe": "Valor absoluto: o n\xFAmero sem o sinal.",
      "entradaId": "abs",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "abs",
      "categoria": "funcao",
      "insertText": "abs(\${1:x})",
      "eSnippet": true
    },
    {
      "detalhe": "Raiz quadrada de um n\xFAmero.",
      "entradaId": "raiz",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "raiz",
      "categoria": "funcao",
      "insertText": "raiz(\${1:x})",
      "eSnippet": true
    },
    {
      "detalhe": "Eleva a base ao expoente (equivale ao operador \`^\`).",
      "entradaId": "funcao-potencia",
      "nivel": 2,
      "status": "v2",
      "rotulo": "potencia",
      "categoria": "funcao",
      "insertText": "potencia($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Arredonda um n\xFAmero para o valor mais pr\xF3ximo.",
      "entradaId": "arredonda",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "arredonda",
      "categoria": "funcao",
      "insertText": "arredonda(\${1:x})",
      "eSnippet": true
    },
    {
      "detalhe": "Descarta a parte decimal, mantendo apenas a parte inteira.",
      "entradaId": "trunca",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "trunca",
      "categoria": "funcao",
      "insertText": "trunca(\${1:x})",
      "eSnippet": true
    },
    {
      "detalhe": "Maior inteiro que n\xE3o ultrapassa o n\xFAmero (arredonda para baixo).",
      "entradaId": "piso",
      "nivel": 3,
      "status": "v2",
      "rotulo": "piso",
      "categoria": "funcao",
      "insertText": "piso($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Menor inteiro que n\xE3o \xE9 menor que o n\xFAmero (arredonda para cima).",
      "entradaId": "teto",
      "nivel": 3,
      "status": "v2",
      "rotulo": "teto",
      "categoria": "funcao",
      "insertText": "teto($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Devolve o maior entre dois n\xFAmeros.",
      "entradaId": "maximo",
      "nivel": 3,
      "status": "v2",
      "rotulo": "maximo",
      "categoria": "funcao",
      "insertText": "maximo($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Devolve o menor entre dois n\xFAmeros.",
      "entradaId": "minimo",
      "nivel": 3,
      "status": "v2",
      "rotulo": "minimo",
      "categoria": "funcao",
      "insertText": "minimo($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Sorteia um n\xFAmero inteiro entre dois limites, ambos inclu\xEDdos.",
      "entradaId": "aleatorio",
      "nivel": 3,
      "status": "v2",
      "rotulo": "aleatorio",
      "categoria": "funcao",
      "insertText": "aleatorio($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Informa quantos caracteres tem um texto ou quantas posi\xE7\xF5es tem um vetor.",
      "entradaId": "tamanho",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "tamanho",
      "categoria": "funcao",
      "insertText": "tamanho(\${1:x})",
      "eSnippet": true
    },
    {
      "detalhe": "Devolve o texto com todas as letras em mai\xFAsculas.",
      "entradaId": "maiusculo",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "maiusculo",
      "categoria": "funcao",
      "insertText": "maiusculo($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Devolve o texto com todas as letras em min\xFAsculas.",
      "entradaId": "minusculo",
      "nivel": 3,
      "status": "mvp",
      "rotulo": "minusculo",
      "categoria": "funcao",
      "insertText": "minusculo($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Informa onde um trecho aparece dentro de um texto.",
      "entradaId": "posicao",
      "nivel": 4,
      "status": "v2",
      "rotulo": "posicao",
      "categoria": "funcao",
      "insertText": "posicao($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Extrai um peda\xE7o de um texto.",
      "entradaId": "copia",
      "nivel": 4,
      "status": "v2",
      "rotulo": "copia",
      "categoria": "funcao",
      "insertText": "copia($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Converte um texto (ou um real) em n\xFAmero inteiro.",
      "entradaId": "como-inteiro",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "como_inteiro",
      "categoria": "funcao",
      "insertText": "como_inteiro($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Converte um texto (ou um inteiro) em n\xFAmero real.",
      "entradaId": "como-real",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "como_real",
      "categoria": "funcao",
      "insertText": "como_real($1)",
      "eSnippet": true
    },
    {
      "detalhe": "Converte um n\xFAmero, caractere ou valor l\xF3gico em texto.",
      "entradaId": "como-texto",
      "nivel": 2,
      "status": "mvp",
      "rotulo": "como_texto",
      "categoria": "funcao",
      "insertText": "como_texto($1)",
      "eSnippet": true
    }
  ]
}
`;function H(i){if(/erros\.json$/.test(i))return Be;if(/compo-library\.json$/.test(i))return He;throw new Error("Arquivo indispon\xEDvel no navegador: "+i)}var J=i=>String(i).replace(/[\\/][^\\/]*$/,"")||"/",W=(...i)=>i.join("/"),Z=i=>String(i);var Je=W(J(Z(import.meta.url)),"erros.json"),De=JSON.parse(H(Je,"utf8")),We=new Map(De.erros.map(i=>[i.codigo,i])),Ne=(i,e)=>i.replace(/\{(\w+)\}/g,(a,o)=>e[o]===void 0?`{${o}}`:String(e[o]));function z(i,e={},a={}){let o=We.get(i);if(!o)throw new Error(`C\xF3digo de erro desconhecido: ${i}`);return{codigo:i,fase:o.fase,tipo:o.tipo,titulo:o.titulo,mensagem:Ne(o.mensagem,e),dica:Ne(o.dica,e),linha:a.linha??null,coluna:a.coluna??null,inicio:a.inicio??null,fim:a.fim??null,trecho:a.trecho??""}}var d=Object.freeze({PALAVRA_CHAVE:"PALAVRA_CHAVE",IDENTIFICADOR:"IDENTIFICADOR",INTEIRO:"INTEIRO",REAL:"REAL",TEXTO:"TEXTO",CARACTERE:"CARACTERE",LOGICO:"LOGICO",OPERADOR:"OPERADOR",DELIMITADOR:"DELIMITADOR",NOVA_LINHA:"NOVA_LINHA",COMENTARIO:"COMENTARIO",ERRO:"ERRO",FIM:"FIM"}),Me=Object.freeze({tamanhoMaximoDeIdentificador:64}),ue=new Map([["<-","<-"],["<=","<="],[">=",">="],["!=","!="],["<>","!="],[":=","<-"]]),Le=new Set(["+","-","*","/","%","^","=","<",">"]),$e=new Set(["(",")","[","]","{","}",","]),Da=new Set([...ue.keys(),...Le,...$e]),M={igual:"A igualdade \xE9 um \xFAnico `=`.",potencia:"A pot\xEAncia usa um \xFAnico `^`.",maiorIgual:"O s\xEDmbolo come\xE7a pelo `>`: escreva `>=`.",menorIgual:"O s\xEDmbolo come\xE7a pelo `<`: escreva `<=`.",e:"Use a palavra `e` para exigir as duas condi\xE7\xF5es.",ou:"Use a palavra `ou` quando basta uma das condi\xE7\xF5es.",nao:"Para negar uma condi\xE7\xE3o, use a palavra `nao`.",diferente:"Digite `!=` (ou `<>`) com o teclado.",atribuicao:"Digite `<-` (menor e h\xEDfen) com o teclado."},Te=new Map([["==",["=",M.igual]],["**",["^",M.potencia]],["=>",[">=",M.maiorIgual]],["=<",["<=",M.menorIgual]],["&&",["e",M.e]],["||",["ou",M.ou]]]),Re=new Map([["!",["nao",M.nao]],["\u2260",["!=",M.diferente]],["\u2264",["<=",M.menorIgual]],["\u2265",[">=",M.maiorIgual]],["\u2190",["<-",M.atribuicao]]]),pe={'"':'"',"\\":"\\",n:`
`,t:"	"},ze={...pe,"'":"'"},ke='"\u201C\u201D',Pe="'\u2018\u2019",Ze=/[ \t\f\v   -​  　﻿]/,Ke=/[\p{L}_][\p{L}\p{N}_]*/uy,Ye=/[\p{L}_]/uy,ea=/[\p{L}\p{N}_]*/uy,V=i=>i!==void 0&&i>="0"&&i<="9",T=i=>String(i).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function ve(i,e,a){if(Math.abs(i.length-e.length)>a)return a+1;let o=Array.from({length:e.length+1},(n,t)=>t);for(let n=1;n<=i.length;n++){let t=[n];for(let s=1;s<=e.length;s++)t[s]=Math.min(o[s]+1,t[s-1]+1,o[s-1]+(i[n-1]===e[s-1]?0:1));o=t}return o[e.length]}var aa=W(J(Z(import.meta.url)),"../../biblioteca/dist/compo-library.json");function he(i=aa){return JSON.parse(H(i,"utf8"))}function oa(i){let e=new Map(i.entradas.map(r=>[r.id,r])),a=new Map;for(let r of i.palavrasReservadas){let c=i.indice.porToken[r],{canonico:u,papel:h,id:p}=c[0],x=h==="operador"?d.OPERADOR:e.get(p).tipo==="literal"?d.LOGICO:d.PALAVRA_CHAVE;a.set(r,{tipo:x,canonico:u,entradas:[...new Set(c.map(l=>l.id))]})}let o=new Set(i.funcoesEmbutidas.map(T)),n=r=>r.tipo===d.OPERADOR||r.tipo===d.DELIMITADOR&&["(","[","{",","].includes(r.valor);function t(r){let c=T(r);if(c.length<3)return null;let u=c.length<=7?1:2,h=null,p=u+1;for(let x of[...a.keys(),...o].sort()){if(x===c)return null;let l=ve(c,x,u);l<p&&(p=l,h=x)}return h}function s(r,c={}){let u=!!c.incluirComentarios,h=[],p=[],x=r.length,l=r.charCodeAt(0)===65279?1:0,R=1,de=l,U=null,me=!1,B=b=>b-de+1,le=(b,g)=>{b.lastIndex=g;let v=b.exec(r);return v?v[0]:null},O=(b,g,v,f,I=R,k=B(v))=>{p.push(z(b,g,{linha:I,coluna:k,inicio:v,fim:f,trecho:r.slice(v,f)}))},q=(b,g,v,f,I,k,L={})=>{let m={tipo:b,valor:g,texto:r.slice(v,f),linha:I,coluna:k,inicio:v,fim:f,quebraAntes:!1,...L};return b===d.COMENTARIO?(u&&h.push(m),m):(m.quebraAntes=me,me=!1,h.push(m),U=m,m)};for(;l<x;){let b=r[l],g=l,v=R,f=B(l);if(b===`
`||b==="\r"){let m=b==="\r"&&r[l+1]===`
`?l+2:l+1;U&&U.tipo!==d.NOVA_LINHA&&(n(U)?me=!0:q(d.NOVA_LINHA,`
`,g,m,v,f)),l=m,R++,de=l;continue}if(Ze.test(b)){l++;continue}if(b==="/"&&r[l+1]==="/"){let m=l+2;for(;m<x&&r[m]!==`
`&&r[m]!=="\r";)m++;q(d.COMENTARIO,r.slice(l+2,m).trim(),g,m,v,f),l=m;continue}if(b==="/"&&r[l+1]==="*"){let m=l+2,E=!1;for(;m<x;){let S=r[m];if(S==="*"&&r[m+1]==="/"){E=!0,m+=2;break}(S===`
`||S==="\r"&&r[m+1]!==`
`)&&(R++,de=m+1),m++}E||O("LEX005",{},g,g+2,v,f),q(d.COMENTARIO,r.slice(l+2,E?m-2:m).trim(),g,m,v,f),l=m;continue}if(ke.includes(b)){let m=l+1,E="",S=!1;for(;m<x;){let N=r[m];if(N===`
`||N==="\r")break;if(N==="\\"){let C=r[m+1];if(C===void 0||C===`
`||C==="\r"){m++;break}Object.hasOwn(pe,C)?E+=pe[C]:(O("LEX004",{letra:C},m,m+2),E+=C),m+=2;continue}if(ke.includes(N)){S=!0,m++;break}E+=N,m++}b!=='"'&&O("LEX012",{encontrado:b},l,l+1,v,f),S||O("LEX002",{tipo:"texto"},l,m,v,f),q(d.TEXTO,E,g,m,v,f,S?{}:{incompleto:!0}),l=m;continue}if(Pe.includes(b)){let m=l+1,E="",S=!1;for(;m<x;){let C=r[m];if(C===`
`||C==="\r")break;if(C==="\\"){let $=r[m+1];if($===void 0||$===`
`||$==="\r"){m++;break}Object.hasOwn(ze,$)?E+=ze[$]:(O("LEX004",{letra:$},m,m+2),E+=$),m+=2;continue}if(Pe.includes(C)){S=!0,m++;break}E+=C,m++}let N=Array.from(E);b!=="'"&&O("LEX012",{encontrado:b},l,l+1,v,f),S?N.length!==1&&O("LEX003",{quantidade:N.length===0?"nenhum":N.length},l,m,v,f):O("LEX002",{tipo:"caractere"},l,m,v,f),q(d.CARACTERE,N[0]??"",g,m,v,f,S?{}:{incompleto:!0}),l=m;continue}if(V(b)){let m=l;for(;V(r[m]);)m++;let E=!1;if(r[m]==="."&&V(r[m+1]))for(E=!0,m++;V(r[m]);)m++;let S=Number(r.slice(l,m));if(q(E?d.REAL:d.INTEIRO,S,g,m,v,f),(E?!Number.isFinite(S):!Number.isSafeInteger(S))&&O("LEX008",{},g,m,v,f),le(Ye,m)!==null){let N=le(ea,m);m+=N.length,O("LEX007",{trecho:r.slice(g,m)},g,m,v,f)}l=m;continue}if(b==="."&&V(r[l+1])){let m=l+1;for(;V(r[m]);)m++;O("LEX011",{trecho:r.slice(l,m)},g,m,v,f),q(d.REAL,+`0${r.slice(l,m)}`,g,m,v,f,{recuperado:!0}),l=m;continue}let I=le(Ke,l);if(I!==null){let m=l+I.length,E=a.get(T(I));if(E)E.tipo===d.LOGICO?q(d.LOGICO,E.canonico==="verdadeiro",g,m,v,f,{entradas:E.entradas}):q(E.tipo,E.canonico,g,m,v,f,{entradas:E.entradas});else{let S=I.normalize("NFC").toLowerCase();Array.from(I).length>Me.tamanhoMaximoDeIdentificador&&O("LEX009",{trecho:I,limite:Me.tamanhoMaximoDeIdentificador},g,m,v,f),q(d.IDENTIFICADOR,S,g,m,v,f,{nome:I,embutida:o.has(T(I))})}l=m;continue}let k=r.slice(l,l+2);if(ue.has(k)){q(d.OPERADOR,ue.get(k),g,l+2,v,f),l+=2;continue}if(Te.has(k)){let[m,E]=Te.get(k);O("LEX006",{encontrado:k,correto:m,explicacao:E},g,l+2,v,f),q(d.OPERADOR,m,g,l+2,v,f,{recuperado:!0}),l+=2;continue}if(Re.has(b)){let[m,E]=Re.get(b);O("LEX006",{encontrado:b,correto:m,explicacao:E},g,l+1,v,f),q(d.OPERADOR,m,g,l+1,v,f,{recuperado:!0}),l++;continue}if(Le.has(b)){q(d.OPERADOR,b,g,l+1,v,f),l++;continue}if($e.has(b)){q(d.DELIMITADOR,b,g,l+1,v,f),l++;continue}if(b===";"){O("LEX010",{},g,l+1,v,f),l++;continue}if(b==="."){O("LEX013",{},g,l+1,v,f),q(d.ERRO,b,g,l+1,v,f),l++;continue}let L=String.fromCodePoint(r.codePointAt(l));O("LEX001",{simbolo:L},g,l+L.length,v,f),q(d.ERRO,L,g,l+L.length,v,f),l+=L.length}return U&&U.tipo!==d.NOVA_LINHA&&q(d.NOVA_LINHA,`
`,x,x,R,B(x),{sintetico:!0}),q(d.FIM,null,x,x,R,B(x)),{tokens:h,erros:p,ok:p.length===0}}return{tokenizar:s,sugerir:t,palavrasReservadas:[...a.keys()].sort()}}function _e(){return oa(he())}var na=5,fe=new Set(["inteiro","real","texto","caractere","logico"]),Fe=new Set(["=","!=","<",">","<=",">="]),K=new Set(["fimse","senao","fimenquanto","fimpara","ate","fimfuncao","fimprocedimento","fimescolha","fim","caso","outrocaso"]),ra=new Set(["inteiro","real","texto","caractere","logico","constante","leia","escreva","escreva_sem_quebra","se","escolha","enquanto","para","repita","interrompa","continue","retorne"]),Ue={enquanto:"enquanto condicao faca ... fimenquanto",para:"para variavel de inicio ate fim faca ... fimpara"},P=class extends Error{},ia=i=>/^\p{L}/u.test(i.texto),xe=class{constructor(e,a,o,{maxErros:n=na}={}){this.fonte=e,this.tokens=a,this.lexer=o,this.maxErros=n,this.i=0,this.erros=[],this.truncado=!1,this.linhasComErro=new Set,this.pilha=[],this.motivo=null,this.modo="trecho",this.subprogramas=[]}atual(){return this.tokens[this.i]}espiar(e=1){return this.tokens[Math.min(this.i+e,this.tokens.length-1)]}anterior(){return this.tokens[this.i-1]??null}avancar(){let e=this.tokens[this.i];return e.tipo!==d.FIM&&this.i++,e}ehPalavra(e,a=this.atual()){return a.tipo===d.PALAVRA_CHAVE&&a.valor===e}ehOperador(e,a=this.atual()){return a.tipo===d.OPERADOR&&a.valor===e}ehDelimitador(e,a=this.atual()){return a.tipo===d.DELIMITADOR&&a.valor===e}fimDeLinha(e=this.atual()){return e.tipo===d.NOVA_LINHA||e.tipo===d.FIM}descrever(e){return e.tipo===d.NOVA_LINHA?"o fim da linha":e.tipo===d.FIM?"o fim do programa":`\`${e.texto}\``}posDe(e){return{linha:e.linha,coluna:e.coluna,inicio:e.inicio,fim:e.fim}}posApos(e){return{linha:e.linha,coluna:e.coluna+(e.fim-e.inicio),inicio:e.fim,fim:e.fim}}posDoQueFalta(){let e=this.atual(),a=this.anterior();return a&&(this.fimDeLinha(e)||e.quebraAntes)?this.posApos(a):this.posDe(e)}reportar(e,a,o){return this.linhasComErro.has(o.linha)?!1:this.erros.length>=this.maxErros?(this.truncado=!0,!1):(this.linhasComErro.add(o.linha),this.erros.push(z(e,a,{...o,trecho:this.fonte.slice(o.inicio,o.fim)})),!0)}falhar(e,a,o){throw this.reportar(e,a,o),new P}sincronizar(){for(;!this.fimDeLinha();)this.avancar();this.atual().tipo===d.NOVA_LINHA&&this.avancar()}tentar(e,a){try{return e()}catch(o){if(!(o instanceof P))throw o;for(;!this.fimDeLinha();)this.avancar();return a()}}marca(e=this.atual()){return{linha:e.linha,coluna:e.coluna,inicio:e.inicio}}no(e,a,o){let n=this.anterior()?.fim??a.inicio;return{tipo:e,...o,pos:{...a,fim:Math.max(n,a.inicio)}}}noErro(e){return this.no("Erro",e,{})}esperarPalavra(e,a,o){return this.ehPalavra(e)?(this.avancar(),!0):(this.reportar(a,o,this.posDoQueFalta()),!1)}esperarFechamento(e,a){return this.ehDelimitador(e)?(this.avancar(),!0):(this.reportar("SIN010",{simbolo:a.texto,linha:a.linha},this.posDe(a)),!1)}fimDoComando(){let e=this.atual();if(e.tipo===d.NOVA_LINHA){this.avancar();return}if(e.tipo===d.FIM)return;let a=this.anterior();this.ehDelimitador("(")?this.reportar("SIN030",{antes:a.texto,depois:e.texto},this.posDe(e)):e.tipo===d.PALAVRA_CHAVE&&ra.has(e.valor)?this.reportar("SIN013",{linha:e.linha},this.posDe(e)):this.reportar("SIN019",{antes:a.texto,depois:e.texto},this.posDe(e)),this.sincronizar()}fimDoCabecalho(){let e=this.atual();if(e.tipo===d.NOVA_LINHA){this.avancar();return}e.tipo!==d.FIM&&this.reportar("SIN013",{linha:e.linha},this.posDe(e))}esperarNome(){let e=this.atual();if(e.tipo===d.IDENTIFICADOR)return this.avancar();let a=this.anterior()?.texto??"o in\xEDcio";return e.tipo===d.PALAVRA_CHAVE||e.tipo===d.LOGICO||e.tipo===d.OPERADOR&&ia(e)?(this.reportar("SIN014",{nome:e.texto},this.posDe(e)),this.avancar()):this.falhar("SIN021",{depois:a,encontrado:this.descrever(e)},this.posDoQueFalta())}comecaExpressao(e=this.atual()){return[d.INTEIRO,d.REAL,d.TEXTO,d.CARACTERE,d.LOGICO,d.IDENTIFICADOR].includes(e.tipo)||this.ehDelimitador("(",e)}lista(e){let a=[e()];for(;;){if(this.ehDelimitador(",")){this.avancar(),a.push(e());continue}if(this.comecaExpressao()&&!this.atual().quebraAntes){let o=this.atual(),n=this.anterior();this.ehDelimitador("(")?this.reportar("SIN030",{antes:n.texto,depois:o.texto},this.posDe(o)):this.reportar("SIN015",{antes:n.texto,depois:o.texto},this.posDe(o)),a.push(e());continue}return a}}bloco(){let e=this.marca(),a=this.pilha[this.pilha.length-1]??null,o=[];for(;;){let n=this.atual();if(n.tipo===d.NOVA_LINHA){this.avancar();continue}if(n.tipo===d.FIM){a&&this.naoFechado(a),this.motivo="nao-fechado";break}if(n.tipo===d.PALAVRA_CHAVE&&K.has(n.valor)){if(a&&a.aceita.has(n.valor)){this.motivo="fechado";break}let s=this.pilha.slice(0,-1).some(r=>r.aceita.has(n.valor));if(a&&s){this.naoFechado(a),this.motivo="nao-fechado";break}if(a){this.reportar("SIN004",{encontrado:n.texto,esperado:a.fecha,linha:a.tok.linha},this.posDe(n)),this.avancar(),this.atual().tipo===d.NOVA_LINHA&&this.avancar(),this.motivo="trocado";break}this.reportar("SIN003",{fecha:n.texto,linha:n.linha},this.posDe(n)),this.sincronizar();continue}let t=this.comandoSeguro();t&&o.push(t)}return this.no("Bloco",e,{comandos:o})}naoFechado(e){this.reportar("SIN002",{abre:e.abre,linha:e.tok.linha,fecha:e.fecha},this.posDe(e.tok))}consumirFechador(e){return this.motivo==="fechado"&&this.ehPalavra(e)?(this.avancar(),!0):!1}comandoSeguro(){let e=this.i;try{return this.comando()}catch(a){if(!(a instanceof P))throw a;return this.i===e&&this.avancar(),this.sincronizar(),null}}comando(){let e=this.atual();if(e.tipo===d.ERRO)throw this.avancar(),new P;if(e.tipo===d.IDENTIFICADOR)return this.comandoComNome();if(e.tipo===d.PALAVRA_CHAVE)switch(e.valor){case"inteiro":case"real":case"texto":case"caractere":case"logico":return this.declaracao();case"constante":return this.constante();case"leia":return this.leia();case"escreva":case"escreva_sem_quebra":return this.escreva();case"se":return this.se();case"escolha":return this.escolha();case"enquanto":return this.enquanto();case"para":return this.para();case"repita":return this.repita();case"interrompa":case"continue":return this.simples(e.valor==="interrompa"?"Interrompa":"Continue");case"retorne":return this.retorne();case"funcao":case"procedimento":return this.subprogramaAninhado();default:break}return this.falhar("SIN018",{encontrado:this.descrever(e)},this.posDe(e))}comandoComNome(){let e=this.atual(),a=this.espiar();if(this.ehDelimitador("(",a)){let n=this.marca(),t=this.chamada(),s=this.no("ChamadaComando",n,{chamada:t});return this.fimDoComando(),s}if(this.ehDelimitador("[",a)||this.ehOperador("<-",a)||this.ehOperador("=",a))return this.atribuicao();this.fimDeLinha(a)&&this.falhar("SIN029",{nome:e.nome},this.posDe(e));let o=this.lexer.sugerir(e.nome);return this.falhar("SIN017",{nome:e.nome,sugestao:o?` Voc\xEA quis dizer \`${o}\`?`:""},this.posDe(e))}simples(e){let a=this.marca();this.avancar();let o=this.no(e,a,{});return this.fimDoComando(),o}atribuicao(){let e=this.marca(),a=this.acesso();this.ehOperador("=")?(this.reportar("SIN007",{linha:this.atual().linha},this.posDe(this.atual())),this.avancar()):this.esperarSeta();let o=this.expressao(),n=this.no("Atribuicao",e,{alvo:a,valor:o});return this.fimDoComando(),n}esperarSeta(){if(this.ehOperador("<-")){this.avancar();return}this.falhar("SIN006",{depois:this.anterior().texto,encontrado:this.descrever(this.atual())},this.posDoQueFalta())}declaracao(){let e=this.marca(),a=this.avancar().valor,o=this.lista(()=>this.declarador()),n=this.no("DeclaracaoVariavel",e,{tipoDado:a,declaradores:o});return this.fimDoComando(),n}declarador(){let e=this.marca(),a=this.esperarNome(),o=[];for(;this.ehDelimitador("[")&&o.length<2;){let t=this.avancar();o.push(this.expressao()),this.esperarFechamento("]",t)}let n=null;return this.ehOperador("<-")&&(this.avancar(),n=this.ehDelimitador("{")?this.listaValores():this.expressao()),this.no("Declarador",e,{nome:a.valor,escrito:a.nome??a.texto,dimensoes:o,inicial:n})}listaValores(){let e=this.marca(),a=this.avancar(),o=this.lista(()=>this.ehDelimitador("{")?this.listaValores():this.expressao());return this.esperarFechamento("}",a),this.no("ListaValores",e,{itens:o})}constante(){let e=this.marca(),a=this.avancar(),o=this.atual();o.tipo===d.PALAVRA_CHAVE&&fe.has(o.valor)||this.falhar("SIN006",{depois:a.texto,encontrado:this.descrever(o)},this.posDoQueFalta());let n=this.avancar().valor,t=this.esperarNome();this.esperarSeta();let s=this.expressao(),r=this.no("Constante",e,{tipoDado:n,nome:t.valor,escrito:t.nome??t.texto,valor:s});return this.fimDoComando(),r}leia(){let e=this.marca();this.avancar();let a=this.lista(()=>{let n=this.atual();return n.tipo!==d.IDENTIFICADOR&&this.falhar("SIN022",{encontrado:this.descrever(n)},this.posDoQueFalta()),this.acesso()}),o=this.no("Leia",e,{alvos:a});return this.fimDoComando(),o}escreva(){let e=this.marca(),a=this.avancar().valor==="escreva",o=this.lista(()=>this.expressao()),n=this.no("Escreva",e,{itens:o,quebra:a});return this.fimDoComando(),n}retorne(){let e=this.marca();this.avancar();let a=this.fimDeLinha()?null:this.expressao(),o=this.no("Retorne",e,{valor:a});return this.fimDoComando(),o}se(){let e=this.atual(),a=this.marca();this.avancar();let o={abre:"se",fecha:"fimse",aceita:new Set(["senao","fimse"]),tok:e},n=this.tentar(()=>this.expressao(),()=>this.noErro(a));this.esperarPalavra("entao","SIN001",{linha:e.linha}),this.fimDoCabecalho(),this.pilha.push(o);let t=this.bloco(),s=null;this.motivo==="fechado"&&this.ehPalavra("senao")&&(this.avancar(),this.fimDeLinha()?this.atual().tipo===d.NOVA_LINHA&&this.avancar():this.reportar("SIN023",{},this.posDe(this.atual())),o.aceita=new Set(["fimse"]),s=this.bloco()),this.pilha.pop();let r=this.consumirFechador("fimse"),c=this.no("Se",a,{condicao:n,entao:t,senao:s});return r&&this.fimDoComando(),c}escolha(){let e=this.atual(),a=this.marca();this.avancar();let o=this.tentar(()=>this.expressao(),()=>this.noErro(a));this.fimDoCabecalho();let n={abre:"escolha",fecha:"fimescolha",aceita:new Set(["caso","outrocaso","fimescolha"]),tok:e};this.pilha.push(n);let t=[],s=null,r=this.bloco();for(r.comandos.length>0&&this.reportar("SIN024",{},r.pos);this.motivo==="fechado"&&this.ehPalavra("caso");){let h=this.marca();this.avancar();let p=this.tentar(()=>this.lista(()=>this.valorDeCaso()),()=>[]);this.fimDoCabecalho();let x=this.bloco();t.push(this.no("Caso",h,{valores:p,corpo:x}))}this.motivo==="fechado"&&this.ehPalavra("outrocaso")&&(this.avancar(),this.fimDoCabecalho(),n.aceita=new Set(["fimescolha"]),s=this.bloco()),this.pilha.pop();let c=this.consumirFechador("fimescolha"),u=this.no("Escolha",a,{expressao:o,casos:t,outro:s});return c&&this.fimDoComando(),u}valorDeCaso(){let e=this.atual(),a=this.marca(),o;if(this.ehOperador("-")&&[d.INTEIRO,d.REAL].includes(this.espiar().tipo)){this.avancar();let n=this.avancar();o=this.no("Literal",a,{tipoDado:n.tipo===d.INTEIRO?"inteiro":"real",valor:-n.valor})}else if([d.INTEIRO,d.REAL,d.TEXTO,d.CARACTERE,d.LOGICO].includes(e.tipo))o=this.literal();else if(e.tipo===d.IDENTIFICADOR)this.avancar(),o=this.no("Identificador",a,{nome:e.valor,escrito:e.nome});else return this.falhar("SIN025",{encontrado:this.descrever(e)},this.posDoQueFalta());return this.atual().tipo===d.OPERADOR&&!this.fimDeLinha()&&this.falhar("SIN025",{encontrado:`\`${this.fonte.slice(a.inicio,this.atual().fim)}...\``},this.posDe(this.atual())),o}enquanto(){let e=this.atual(),a=this.marca();this.avancar();let o=this.tentar(()=>this.expressao(),()=>this.noErro(a));this.esperarPalavra("faca","SIN008",{comando:"enquanto",linha:e.linha,modelo:Ue.enquanto}),this.fimDoCabecalho(),this.pilha.push({abre:"enquanto",fecha:"fimenquanto",aceita:new Set(["fimenquanto"]),tok:e});let n=this.bloco();this.pilha.pop();let t=this.consumirFechador("fimenquanto"),s=this.no("Enquanto",a,{condicao:o,corpo:n});return t&&this.fimDoComando(),s}para(){let e=this.atual(),a=this.marca();this.avancar();let o=this.tentar(()=>{let h=this.marca(),p=this.esperarNome();return this.no("Identificador",h,{nome:p.valor,escrito:p.nome??p.texto})},()=>this.noErro(a));this.esperarPalavra("de","SIN026",{linha:e.linha,palavra:"de"});let n=this.tentar(()=>this.expressao(),()=>this.noErro(a));this.esperarPalavra("ate","SIN009",{comando:"para",linha:e.linha});let t=this.tentar(()=>this.expressao(),()=>this.noErro(a)),s=null;this.ehPalavra("passo")&&(this.avancar(),s=this.tentar(()=>this.expressao(),()=>this.noErro(a))),this.esperarPalavra("faca","SIN008",{comando:"para",linha:e.linha,modelo:Ue.para}),this.fimDoCabecalho(),this.pilha.push({abre:"para",fecha:"fimpara",aceita:new Set(["fimpara"]),tok:e});let r=this.bloco();this.pilha.pop();let c=this.consumirFechador("fimpara"),u=this.no("Para",a,{variavel:o,inicio:n,fim:t,passo:s,corpo:r});return c&&this.fimDoComando(),u}repita(){let e=this.atual(),a=this.marca();this.avancar(),this.fimDoCabecalho(),this.pilha.push({abre:"repita",fecha:"ate",aceita:new Set(["ate"]),tok:e});let o=this.bloco();this.pilha.pop();let n=this.noErro(a),t=!1;this.consumirFechador("ate")&&(t=!0,n=this.tentar(()=>this.expressao(),()=>this.noErro(a)));let s=this.no("Repita",a,{corpo:o,condicao:n});return t&&this.fimDoComando(),s}subprogramaAninhado(){let e=this.atual();return this.reportar("SIN016",{linha:e.linha},this.posDe(e)),this.subprograma(),null}subprograma(){let e=this.atual(),a=this.marca(),o=e.valor==="funcao";this.avancar();let n=null;if(o){let x=this.atual();x.tipo===d.PALAVRA_CHAVE&&fe.has(x.valor)?n=this.avancar().valor:this.reportar("SIN028",{},this.posDoQueFalta())}let t=this.tentar(()=>this.esperarNome(),()=>({valor:"",texto:"",nome:""})),s=[];if(this.ehDelimitador("(")){let x=this.avancar();this.ehDelimitador(")")||(s=this.tentar(()=>this.lista(()=>this.parametro()),()=>[])),this.esperarFechamento(")",x)}else this.reportar("SIN027",{nome:t.nome??t.texto},this.posDoQueFalta());this.fimDoCabecalho();let r=o?"fimfuncao":"fimprocedimento";this.pilha.push({abre:e.valor,fecha:r,aceita:new Set([r]),tok:e});let c=this.bloco();this.pilha.pop();let u=this.consumirFechador(r),h={nome:t.valor,escrito:t.nome??t.texto,parametros:s,corpo:c},p=o?this.no("Funcao",a,{...h,tipoRetorno:n}):this.no("Procedimento",a,h);return u&&this.fimDoComando(),p}parametro(){let e=this.marca(),a=!1;this.ehPalavra("ref")&&(this.avancar(),a=!0);let o=this.atual();o.tipo===d.PALAVRA_CHAVE&&fe.has(o.valor)||this.falhar("SIN031",{encontrado:this.descrever(o)},this.posDoQueFalta());let n=this.avancar().valor,t=this.esperarNome(),s=0;for(;this.ehDelimitador("[")&&s<2;){let r=this.avancar();this.esperarFechamento("]",r),s++}return this.no("Parametro",e,{nome:t.valor,escrito:t.nome??t.texto,tipoDado:n,ref:a,dimensoes:s})}expressao(){return this.exprOu()}binaria(e,a,o){return{tipo:"Binaria",operador:e,esquerda:a,direita:o,pos:{...a.pos,fim:o.pos.fim}}}exprOu(){let e=this.exprE();for(;this.ehOperador("ou");)this.avancar(),e=this.binaria("ou",e,this.exprE());return e}exprE(){let e=this.exprNao();for(;this.ehOperador("e");)this.avancar(),e=this.binaria("e",e,this.exprNao());return e}exprNao(){if(this.ehOperador("nao")){let e=this.marca();this.avancar();let a=this.exprNao();return this.no("Unaria",e,{operador:"nao",operando:a})}return this.relacional()}relacional(){let e=this.aditiva();if(this.atual().tipo===d.OPERADOR&&Fe.has(this.atual().valor)){let a=this.avancar();for(e=this.binaria(a.valor,e,this.aditiva());this.atual().tipo===d.OPERADOR&&Fe.has(this.atual().valor);){this.reportar("SIN005",{},this.posDe(this.atual()));let o=this.avancar();e=this.binaria(o.valor,e,this.aditiva())}}return e}aditiva(){let e=this.multiplicativa();for(;this.ehOperador("+")||this.ehOperador("-");){let a=this.avancar();e=this.binaria(a.valor,e,this.multiplicativa())}return e}multiplicativa(){let e=this.unaria();for(;["*","/","div","%"].some(a=>this.ehOperador(a));){let a=this.avancar();e=this.binaria(a.valor,e,this.unaria())}return e}unaria(){if(this.ehOperador("-")){let e=this.marca();this.avancar();let a=this.unaria();return this.no("Unaria",e,{operador:"-",operando:a})}return this.potencia()}potencia(){let e=this.primario();return this.ehOperador("^")?(this.avancar(),this.binaria("^",e,this.unaria())):e}literal(){let e=this.avancar();return{tipo:"Literal",tipoDado:{[d.INTEIRO]:"inteiro",[d.REAL]:"real",[d.TEXTO]:"texto",[d.CARACTERE]:"caractere",[d.LOGICO]:"logico"}[e.tipo],valor:e.valor,pos:{linha:e.linha,coluna:e.coluna,inicio:e.inicio,fim:e.fim}}}primario(){let e=this.atual();switch(e.tipo){case d.INTEIRO:case d.REAL:case d.TEXTO:case d.CARACTERE:case d.LOGICO:return this.literal();case d.IDENTIFICADOR:return this.ehDelimitador("(",this.espiar())?this.chamada():this.acesso();case d.DELIMITADOR:if(e.valor==="("){let a=this.avancar(),o=this.expressao();return this.esperarFechamento(")",a),o}break;case d.OPERADOR:e.valor==="nao"&&this.falhar("SIN020",{},this.posDe(e));break;case d.ERRO:throw this.avancar(),new P;default:break}return this.falhar("SIN006",{depois:this.anterior()?.texto??"o in\xEDcio",encontrado:this.descrever(e)},this.posDoQueFalta())}acesso(){let e=this.atual();e.tipo!==d.IDENTIFICADOR&&this.falhar("SIN021",{depois:this.anterior()?.texto??"o in\xEDcio",encontrado:this.descrever(e)},this.posDoQueFalta());let a=this.marca();this.avancar();let o={tipo:"Identificador",nome:e.valor,escrito:e.nome,pos:{linha:e.linha,coluna:e.coluna,inicio:e.inicio,fim:e.fim}};for(;this.ehDelimitador("[");){let n=this.avancar(),t=this.expressao();this.esperarFechamento("]",n),o=this.no("Indice",a,{base:o,indice:t})}return o}chamada(){let e=this.avancar(),a=this.marca(e),o=this.avancar(),n=this.ehDelimitador(")")?[]:this.lista(()=>this.expressao());return this.esperarFechamento(")",o),this.no("Chamada",a,{nome:e.valor,escrito:e.nome,argumentos:n})}analisarPrograma(){let e=this.marca(),a=null,o=[],n=[];if(this.ehPalavra("algoritmo")){this.avancar();let c=this.atual();c.tipo===d.TEXTO?(a=c.valor,this.avancar(),this.fimDoComando()):(this.reportar("SIN006",{depois:"algoritmo",encontrado:this.descrever(c)},this.posDoQueFalta()),this.sincronizar())}let t=!1;for(;!this.ehPalavra("inicio")&&this.atual().tipo!==d.FIM;){let c=this.atual();if(c.tipo===d.NOVA_LINHA){this.avancar();continue}let u=this.i;try{if(this.ehPalavra("constante")){o.push(this.constante());continue}if(this.ehPalavra("funcao")||this.ehPalavra("procedimento")){n.push(this.subprograma());continue}if(c.tipo===d.PALAVRA_CHAVE&&K.has(c.valor)){this.reportar("SIN003",{fecha:c.texto,linha:c.linha},this.posDe(c)),this.sincronizar();continue}t||(this.reportar("SIN011",{linha:c.linha},this.posDe(c)),t=!0),this.comando()}catch(h){if(!(h instanceof P))throw h;this.i===u&&this.avancar(),this.sincronizar()}}let s;if(this.ehPalavra("inicio")){let c=this.atual(),u=this.marca();this.avancar(),this.fimDoCabecalho(),this.pilha.push({abre:"inicio",fecha:"fim",aceita:new Set(["fim"]),tok:c});let h=this.bloco();this.pilha.pop();let p=this.consumirFechador("fim");s=this.no("Bloco",u,{comandos:h.comandos}),p&&this.fimDoComando()}else this.reportar("SIN012",{},this.anterior()?this.posApos(this.anterior()):this.posDe(this.atual())),s=this.no("Bloco",e,{comandos:[]});let r=!1;for(;this.atual().tipo!==d.FIM;){let c=this.atual();c.tipo!==d.NOVA_LINHA&&!r&&(c.tipo===d.PALAVRA_CHAVE&&K.has(c.valor)?this.reportar("SIN003",{fecha:c.texto,linha:c.linha},this.posDe(c)):this.reportar("SIN011",{linha:c.linha},this.posDe(c)),r=!0),this.avancar()}return this.no("Programa",e,{modo:"programa",cabecalho:a,constantes:o,subprogramas:n,principal:s})}analisarTrecho(){let e=this.marca();this.pilha.length=0;let a=[];for(;;){let n=this.blocoDeTrecho();if(a.push(...n.comandos),this.atual().tipo===d.FIM)break}let o=this.no("Bloco",e,{comandos:a});return this.no("Programa",e,{modo:"trecho",cabecalho:null,constantes:[],subprogramas:this.subprogramas,principal:o})}blocoDeTrecho(){let e=this.marca(),a=[];for(;this.atual().tipo!==d.FIM;){let o=this.atual();if(o.tipo===d.NOVA_LINHA){this.avancar();continue}if(o.tipo===d.PALAVRA_CHAVE&&K.has(o.valor)){this.reportar("SIN003",{fecha:o.texto,linha:o.linha},this.posDe(o)),this.sincronizar();continue}if(this.ehPalavra("funcao")||this.ehPalavra("procedimento")){let t=this.i;try{this.subprogramas.push(this.subprograma())}catch(s){if(!(s instanceof P))throw s;this.i===t&&this.avancar(),this.sincronizar()}continue}let n=this.comandoSeguro();n&&a.push(n)}return this.no("Bloco",e,{comandos:a})}};function Ve(i){function e(a,o={}){let{tokens:n,erros:t}=i.tokenizar(a),s=n.some(p=>p.tipo===d.PALAVRA_CHAVE&&p.valor==="inicio"),r=o.modo==="programa"||o.modo==="trecho"?o.modo:s?"programa":"trecho",c=new xe(a,n,i,{maxErros:o.maxErros});c.modo=r;let u=r==="programa"?c.analisarPrograma():c.analisarTrecho(),h=[...t,...c.erros].sort((p,x)=>p.inicio-x.inicio||p.codigo.localeCompare(x.codigo));return{ast:u,erros:h,tokens:n,modo:r,ok:h.length===0,truncado:c.truncado}}return{analisar:e}}var ta=5,w=i=>i==="inteiro"||i==="real",D=i=>i==="texto"||i==="caractere",X=i=>typeof i=="string"&&i.endsWith("]"),ae=i=>(String(i).match(/\[\]/g)??[]).length,be=i=>String(i).replace(/\[\]/g,""),Y=(i,e)=>i+"[]".repeat(e);function A(i){let e=ae(i);return e===1?`vetor de ${be(i)}`:e===2?`matriz de ${be(i)}`:i==="logico"?"l\xF3gico":String(i)}var ge=(i,e)=>i===e||i==="real"&&e==="inteiro"||i==="texto"&&e==="caractere",ye={N:{desc:"um n\xFAmero",casa:w},I:{desc:"inteiro",casa:i=>i==="inteiro"},S:{desc:"texto",casa:D},TN:{desc:"texto ou n\xFAmero",casa:i=>D(i)||w(i)},NSL:{desc:"n\xFAmero, texto ou l\xF3gico",casa:i=>w(i)||D(i)||i==="logico"},V:{desc:"texto, vetor ou matriz",casa:i=>i==="texto"||X(i)}},j=(i,e)=>i==="inteiro"&&e==="inteiro"?"inteiro":"real",ee={abs:[{args:["N"],res:i=>i}],raiz:[{args:["N"],res:()=>"real"}],potencia:[{args:["N","N"],res:j}],arredonda:[{args:["N"],res:()=>"inteiro"},{args:["N","I"],res:()=>"real"}],trunca:[{args:["N"],res:()=>"inteiro"}],piso:[{args:["N"],res:()=>"inteiro"}],teto:[{args:["N"],res:()=>"inteiro"}],maximo:[{args:["N","N"],res:j}],minimo:[{args:["N","N"],res:j}],aleatorio:[{args:["I","I"],res:()=>"inteiro"}],tamanho:[{args:["V"],res:()=>"inteiro"}],maiusculo:[{args:["S"],res:()=>"texto"}],minusculo:[{args:["S"],res:()=>"texto"}],posicao:[{args:["S","S"],res:()=>"inteiro"}],copia:[{args:["S","I","I"],res:()=>"texto"}],como_inteiro:[{args:["TN"],res:()=>"inteiro"}],como_real:[{args:["TN"],res:()=>"real"}],como_texto:[{args:["NSL"],res:()=>"texto"}]};function _(i,e,a){i&&typeof i=="object"&&Object.defineProperty(i,e,{value:a,enumerable:!1,writable:!0,configurable:!0})}function F(i,e){if(!(!i||typeof i!="object"))switch(i.tipo){case"Literal":return i.valor;case"Identificador":{let a=e(i.nome);return a&&a.classe==="constante"?a.valor:void 0}case"Unaria":{if(i.operador!=="-")return;let a=F(i.operando,e);return typeof a=="number"?-a:void 0}case"Binaria":{let a=F(i.esquerda,e),o=F(i.direita,e);if(typeof a!="number"||typeof o!="number")return;let n;switch(i.operador){case"+":n=a+o;break;case"-":n=a-o;break;case"*":n=a*o;break;case"/":n=o===0?void 0:a/o;break;case"div":n=o===0?void 0:Math.trunc(a/o);break;case"%":n=o===0?void 0:a%o;break;case"^":n=Number.isInteger(a)&&Number.isInteger(o)&&o<0?void 0:a**o;break;default:return}return Number.isFinite(n)?n:void 0}default:return}}var sa=i=>i&&i.tipo==="Literal"&&i.tipoDado==="logico"&&(i.valor===!0||i.valor==="verdadeiro");function G(i){for(let e of i?.comandos??[])if(e&&(e.tipo==="Interrompa"||e.tipo==="Se"&&(G(e.entao)||G(e.senao))||e.tipo==="Escolha"&&((e.casos??[]).some(a=>G(a.corpo))||G(e.outro))))return!0;return!1}function ca(i){switch(i?.tipo){case"Retorne":return!0;case"Se":return!!i.senao&&y(i.entao)&&y(i.senao);case"Escolha":return!!i.outro&&(i.casos??[]).every(e=>y(e.corpo))&&y(i.outro);case"Repita":return y(i.corpo);case"Enquanto":return sa(i.condicao)&&!G(i.corpo);default:return!1}}function y(i){for(let e of i?.comandos??[]){if(e?.tipo==="Interrompa")return!1;if(ca(e))return!0}return!1}var Ee=class{constructor(e){this.maxErros=e,this.erros=[],this.linhas=new Set,this.simbolos=[],this.global=new Map,this.escopo=new Map,this.nomeEscopo="global",this.naoDeclarados=new Set,this.sub=null,this.profundidadeLaco=0,this.controles=[]}reportar(e,a,o){let n=o?.pos??{};if(n.linha!=null){if(this.linhas.has(n.linha))return;this.linhas.add(n.linha)}this.erros.push(z(e,a,n))}procurar(e){return this.escopo.get(e)??this.global.get(e)}declarar(e,a,o=this.escopo){let n=this.escopo.get(e.nome)??this.global.get(e.nome);return n?(this.reportar("SEM002",{nome:e.escrito,linha:n.linha??"?"},a),!1):(o.set(e.nome,e),this.simbolos.push({nome:e.escrito,classe:e.classe,tipo:e.tipo,linha:e.linha,escopo:this.nomeEscopo}),_(a,"simbolo",e),!0)}sugerir(e,a){if(e.length<3)return"";let o=e.length<=7?1:2,n=T(e),t=null,s=o+1;for(let r of a){let c=T(r);if(c===n)continue;let u=ve(n,c,o);u<s&&(s=u,t=r)}return t?` Voc\xEA quis dizer \`${t}\`?`:""}nomesVisiveis(e=!0,a=!1){let o=[];for(let n of[this.escopo,this.global])for(let t of n.values())(!(t.classe==="funcao"||t.classe==="procedimento")||e)&&o.push(t.escrito);return a&&o.push(...Object.keys(ee)),o}naoDeclarado(e,a=!1){if(this.naoDeclarados.has(e.nome))return;this.naoDeclarados.add(e.nome);let o=a?[...[...this.global.values()].filter(n=>n.classe==="funcao"||n.classe==="procedimento").map(n=>n.escrito),...Object.keys(ee)]:this.nomesVisiveis(!1);this.reportar("SEM001",{nome:e.escrito??e.nome,sugestao:this.sugerir(e.escrito??e.nome,o)},e)}analisar(e){if(!e||e.tipo!=="Programa")return;for(let o of e.constantes??[])this.constante(o,this.global);let a=[];for(let o of e.subprogramas??[]){if(!o||!o.nome)continue;let n=o.tipo==="Funcao",t={classe:n?"funcao":"procedimento",nome:o.nome,escrito:o.escrito??o.nome,tipo:n?o.tipoRetorno:"vazio",parametros:(o.parametros??[]).map(s=>({nome:s.escrito??s.nome,tipo:Y(s.tipoDado,s.dimensoes??0),ref:!!s.ref})),linha:o.pos?.linha,decl:o};this.declarar(t,o,this.global)&&a.push([o,t])}for(let[o,n]of a)this.subprograma(o,n);this.iniciarEscopo("principal",null),this.bloco(e.principal)}iniciarEscopo(e,a){this.escopo=new Map,this.nomeEscopo=e,this.naoDeclarados=new Set,this.sub=a,this.profundidadeLaco=0,this.controles=[]}constante(e,a=this.escopo){if(!e||!e.nome)return;let o=this.expr(e.valor);o!=="erro"&&this.checarAtribuicao(e.escrito??e.nome,e.tipoDado,o,e.valor);let n={classe:"constante",nome:e.nome,escrito:e.escrito??e.nome,tipo:e.tipoDado,valor:F(e.valor,t=>this.procurar(t)),linha:e.pos?.linha,decl:e};this.declarar(n,e,a)}subprograma(e,a){this.iniciarEscopo(a.escrito,a);for(let o of e.parametros??[])!o||!o.nome||this.declarar({classe:"parametro",nome:o.nome,escrito:o.escrito??o.nome,tipo:Y(o.tipoDado,o.dimensoes??0),ref:!!o.ref,linha:o.pos?.linha,decl:o},o);this.bloco(e.corpo),a.classe==="funcao"&&!y(e.corpo)&&this.reportar("SEM008",{nome:a.escrito},e)}bloco(e){for(let a of e?.comandos??[])this.comando(a)}comando(e){if(!(!e||typeof e!="object"))switch(e.tipo){case"DeclaracaoVariavel":return this.declaracao(e);case"Constante":return this.constante(e);case"Atribuicao":return this.atribuicao(e);case"Leia":for(let a of e.alvos??[])this.alvo(a);return;case"Escreva":for(let a of e.itens??[])this.expr(a);return;case"Se":this.condicao(e.condicao),this.bloco(e.entao),this.bloco(e.senao);return;case"Escolha":return this.escolha(e);case"Enquanto":this.condicao(e.condicao),this.laco(e.corpo);return;case"Para":return this.para(e);case"Repita":this.laco(e.corpo),this.condicao(e.condicao);return;case"Interrompa":case"Continue":this.profundidadeLaco===0&&this.reportar("SEM011",{comando:e.tipo==="Interrompa"?"interrompa":"continue"},e);return;case"Retorne":return this.retorne(e);case"ChamadaComando":this.chamada(e.chamada,"comando");return;default:return}}laco(e){this.profundidadeLaco++,this.bloco(e),this.profundidadeLaco--}condicao(e){let a=this.expr(e);a!=="erro"&&a!=="logico"&&this.reportar("SEM005",{tipo:A(a)},e)}checarAtribuicao(e,a,o,n){ge(a,o)||(a==="inteiro"&&o==="real"?this.reportar("SEM006",{},n):this.reportar("SEM004",{nome:e,tipoVar:A(a),tipoValor:A(o)},n))}declaracao(e){for(let a of e.declaradores??[]){if(!a||!a.nome)continue;let o=a.escrito??a.nome,n=a.dimensoes??[],t=[];for(let s of n){let r=this.expr(s);if(r==="erro"){t.push(void 0);continue}let c=r==="inteiro"?F(s,u=>this.procurar(u)):void 0;if(typeof c!="number"){this.reportar("SEM014",{},s),t.push(void 0);continue}c<=0&&this.reportar("SEM025",{valor:c},s),t.push(c)}_(a,"tamanhos",t),a.inicial&&this.inicializador(e.tipoDado,o,a.inicial,t),this.declarar({classe:"variavel",nome:a.nome,escrito:o,tipo:Y(e.tipoDado,n.length),tamanhos:t,linha:a.pos?.linha??e.pos?.linha,decl:a},a)}}inicializador(e,a,o,n){let t=n.length,s=o.tipo==="ListaValores";if(t===0){if(s){this.reportar("SEM020",{nome:a,problema:"\xE9 uma vari\xE1vel simples e n\xE3o aceita lista `{ }`"},o);return}let c=this.expr(o);c!=="erro"&&this.checarAtribuicao(a,e,c,o);return}if(!s){this.expr(o,!0),this.reportar("SEM020",{nome:a,problema:`\xE9 ${t===1?"um vetor":"uma matriz"} e precisa de uma lista \`{ }\` com os valores`},o);return}let r=o.itens??[];if(t===1){n[0]!==void 0&&r.length!==n[0]&&this.reportar("SEM019",{nome:a,recebido:r.length,esperado:n[0]},o);for(let c of r)this.itemDeLista(e,a,c,"\xE9 um vetor: a lista n\xE3o pode conter outras listas");return}n[0]!==void 0&&r.length!==n[0]&&this.reportar("SEM019",{nome:a,recebido:r.length,esperado:n[0]},o);for(let c of r){if(c.tipo!=="ListaValores"){this.expr(c),this.reportar("SEM020",{nome:a,problema:"\xE9 uma matriz: escreva uma lista para cada linha, como `{{1, 2}, {3, 4}}`"},c);continue}let u=c.itens??[];n[1]!==void 0&&u.length!==n[1]&&this.reportar("SEM019",{nome:a,recebido:u.length,esperado:n[1]},c);for(let h of u)this.itemDeLista(e,a,h,"\xE9 uma matriz de duas dimens\xF5es: a lista n\xE3o pode ter um terceiro n\xEDvel")}}itemDeLista(e,a,o,n){if(o?.tipo==="ListaValores"){this.reportar("SEM020",{nome:a,problema:n},o);return}let t=this.expr(o);t!=="erro"&&this.checarAtribuicao(a,e,t,o)}alvo(e){let a=this.acesso(e,!1);if(_(e,"tipoResolvido",a.tipo),a.tipo==="erro"||!a.simbolo)return{tipo:"erro"};let o=a.simbolo,n=o.escrito;return o.classe==="constante"?(this.reportar("SEM007",{nome:n},e),{tipo:"erro"}):a.indexaTexto?(this.reportar("SEM030",{nome:n},e),{tipo:"erro"}):this.controles.includes(o)?(this.reportar("SEM012",{nome:n},e),{tipo:"erro"}):{tipo:a.tipo,simbolo:o}}atribuicao(e){let a=this.alvo(e.alvo),o=this.expr(e.valor);a.tipo==="erro"||o==="erro"||this.checarAtribuicao(a.simbolo.escrito,a.tipo,o,e.valor)}escolha(e){let a=this.expr(e.expressao),o=a==="inteiro"||D(a);a!=="erro"&&!o&&this.reportar("SEM032",{tipo:A(a)},e.expressao);let n=new Map;for(let t of e.casos??[]){for(let s of t?.valores??[]){let r=this.expr(s),c=F(s,x=>this.procurar(x));if(!(s?.tipo==="Literal"||s?.tipo==="Identificador"&&this.procurar(s.nome)?.classe==="constante"||c!==void 0)){r!=="erro"&&this.reportar("SEM024",{},s);continue}if(r==="erro"||a==="erro"||!o)continue;if(!(r===a||D(r)&&D(a))){this.reportar("SEM003",{operador:"=",tipoEsq:A(a),tipoDir:A(r)},s);continue}if(c===void 0)continue;let p=String(c);n.has(p)?this.reportar("SEM023",{valor:s.tipo==="Literal"?this.texto(s):s.escrito??p,linha:n.get(p)},s):n.set(p,s.pos?.linha??"?")}this.bloco(t?.corpo)}this.bloco(e.outro)}texto(e){return e.tipoDado==="texto"?`"${e.valor}"`:e.tipoDado==="caractere"?`'${e.valor}'`:String(e.valor)}para(e){let a=e.variavel,o=null;if(a&&a.tipo==="Identificador"){let t=this.acesso(a,!1);t.tipo!=="erro"&&t.simbolo&&(o=t.simbolo,o.classe==="constante"?(this.reportar("SEM007",{nome:o.escrito},a),o=null):t.tipo!=="inteiro"?this.reportar("SEM029",{onde:`A vari\xE1vel \`${o.escrito}\``,tipo:A(t.tipo)},a):this.controles.includes(o)&&(this.reportar("SEM012",{nome:o.escrito},a),o=null))}let n=[["O valor inicial",e.inicio],["O limite",e.fim],["O passo",e.passo]];for(let[t,s]of n){if(!s)continue;let r=this.expr(s);r!=="erro"&&r!=="inteiro"&&this.reportar("SEM029",{onde:t,tipo:A(r)},s)}e.passo&&F(e.passo,t=>this.procurar(t))===0&&this.reportar("SEM026",{},e.passo),o&&this.controles.push(o),this.laco(e.corpo),o&&this.controles.pop()}retorne(e){if(!this.sub){this.reportar("SEM015",{},e);return}if(!(this.sub.classe==="funcao")){e.valor&&(this.expr(e.valor),this.reportar("SEM021",{problema:`O procedimento \`${this.sub.escrito}\` n\xE3o devolve valor, mas este \`retorne\` tem um valor.`},e));return}if(!e.valor){this.reportar("SEM021",{problema:`A fun\xE7\xE3o \`${this.sub.escrito}\` precisa devolver um ${A(this.sub.tipo)}, mas este \`retorne\` est\xE1 vazio.`},e);return}let o=this.expr(e.valor);o!=="erro"&&!ge(this.sub.tipo,o)&&this.reportar("SEM022",{nome:this.sub.escrito,tipoFuncao:A(this.sub.tipo),tipoValor:A(o)},e.valor)}expr(e,a=!1){if(!e||typeof e!="object"||e.tipo==="Erro")return"erro";let o=this.exprInterna(e,a);return _(e,"tipoResolvido",o),o}exprInterna(e,a){switch(e.tipo){case"Literal":return e.tipoDado;case"Identificador":case"Indice":return this.acesso(e,a).tipo;case"Binaria":return this.binaria(e);case"Unaria":return this.unaria(e);case"Chamada":return this.chamada(e,"valor");case"ListaValores":for(let o of e.itens??[])this.expr(o);return"erro";default:return"erro"}}acesso(e,a){let o=[],n=e;for(;n&&n.tipo==="Indice";)o.unshift(n.indice),n=n.base;let t={tipo:"erro",simbolo:null,indexaTexto:!1};if(!n||n.tipo!=="Identificador"){for(let l of o)this.expr(l);return t}let s=this.procurar(n.nome);if(_(n,"simbolo",s??null),!s){this.naoDeclarado(n);for(let l of o)this.expr(l);return t}if(s.classe==="funcao"||s.classe==="procedimento"){this.reportar("SEM017",{nome:s.escrito,tipoSub:s.classe==="funcao"?"uma fun\xE7\xE3o":"um procedimento"},n);for(let l of o)this.expr(l);return t}for(let l of o){let R=this.expr(l);R!=="erro"&&R!=="inteiro"&&this.reportar("SEM013",{nome:s.escrito,problema:`recebeu um \xEDndice do tipo ${A(R)}, mas o \xEDndice precisa ser inteiro`},l)}let r=s.tipo,c=ae(r),u=be(r),h=o.length,p={tipo:"erro",simbolo:s,indexaTexto:!1},x=l=>`${l} \xEDndice${l===1?"":"s"}`;if(h===0){if(c>0&&!a)return this.reportar("SEM013",{nome:s.escrito,problema:`\xE9 ${c===1?"um vetor":"uma matriz"} e precisa de ${x(c)} aqui (exemplo: \`${s.escrito}${"[0]".repeat(c)}\`)`},n),{...p,tipo:"erro"};p.tipo=r}else c===0?r==="texto"&&h===1?(p.tipo="caractere",p.indexaTexto=!0):this.reportar("SEM013",{nome:s.escrito,problema:r==="texto"?"\xE9 um texto e aceita s\xF3 1 \xEDndice":"n\xE3o \xE9 vetor, matriz nem texto, ent\xE3o n\xE3o aceita \xEDndice"},e):h>c?this.reportar("SEM013",{nome:s.escrito,problema:`precisa de ${x(c)}, mas foram usados ${h}`},e):h<c?a?p.tipo=Y(u,c-h):this.reportar("SEM013",{nome:s.escrito,problema:`precisa de ${x(c)}, mas foram usados ${h}`},e):p.tipo=u;return p}binaria(e){let a=this.expr(e.esquerda),o=this.expr(e.direita);if(a==="erro"||o==="erro")return"erro";let n=e.operador,t=null,s=w(a)&&w(o);switch(n){case"+":t=s?j(a,o):D(a)&&D(o)?"texto":null;break;case"-":case"*":t=s?j(a,o):null;break;case"/":t=s?"real":null;break;case"div":case"%":t=a==="inteiro"&&o==="inteiro"?"inteiro":null;break;case"^":t=s?j(a,o):null;break;case"=":case"!=":t=s||D(a)&&D(o)||a==="logico"&&o==="logico"?"logico":null;break;case"<":case">":case"<=":case">=":t=s||D(a)&&D(o)?"logico":null;break;case"e":case"ou":t=a==="logico"&&o==="logico"?"logico":null;break;default:return"erro"}return t===null?(this.reportar("SEM003",{operador:n,tipoEsq:A(a),tipoDir:A(o)},e),"erro"):t}unaria(e){let a=this.expr(e.operando);return a==="erro"?"erro":e.operador==="-"&&w(a)?a:e.operador==="nao"&&a==="logico"?"logico":(this.reportar("SEM033",{operador:e.operador,tipo:A(a)},e),"erro")}variavelValida(e){let a=t=>t?.tipo==="Indice"?a(t.base):t,o=a(e);if(!o||o.tipo!=="Identificador"||e.tipo!=="Identificador"&&e.tipo!=="Indice")return!1;let n=this.procurar(o.nome);return!!n&&(n.classe==="variavel"||n.classe==="parametro")}chamada(e,a){if(!e||typeof e!="object")return"erro";let o=e.escrito??e.nome,n=e.argumentos??[],t=this.global.get(e.nome),s=t&&(t.classe==="funcao"||t.classe==="procedimento")?t:null,r=!s&&Object.hasOwn(ee,e.nome)?ee[e.nome]:null,c=n.map(u=>this.expr(u,!0));if(!s&&!r){let u=this.procurar(e.nome);return u?this.reportar("SEM018",{nome:u.escrito},e):this.naoDeclarado(e,!0),"erro"}return _(e,"simbolo",s??null),_(e,"embutida",!!r),s?this.chamadaUsuario(e,o,s,n,c,a):this.chamadaEmbutida(e,o,r,n,c,a)}chamadaUsuario(e,a,o,n,t,s){let r=o.parametros;if(o.classe==="procedimento"&&s==="valor")return this.reportar("SEM010",{nome:o.escrito},e),"erro";if(o.classe==="funcao"&&s==="comando"&&this.reportar("SEM031",{nome:o.escrito},e),n.length!==r.length)this.reportar("SEM009",{nome:o.escrito,esperado:r.length,recebido:n.length},e);else for(let c=0;c<r.length;c++)this.argumento(o,r[c],n[c],t[c],c+1);return o.classe==="funcao"?o.tipo:"vazio"}argumento(e,a,o,n,t){if(n==="erro")return;let s={nome:e.escrito,posicao:t};if(X(a.tipo)){if(n===a.tipo)return;X(n)&&ae(n)===ae(a.tipo)?this.reportar("SEM027",{...s,esperado:A(a.tipo),recebido:A(n)},o):this.reportar("SEM028",{...s,esperado:A(a.tipo),recebido:A(n)},o);return}if(X(n)){this.reportar("SEM028",{...s,esperado:A(a.tipo),recebido:A(n)},o);return}if(a.ref){if(!this.variavelValida(o)){this.reportar("SEM016",{nome:a.nome},o);return}let r=this.procurar((function c(u){return u.tipo==="Indice"?c(u.base):u})(o).nome);if(r&&this.controles.includes(r)){this.reportar("SEM012",{nome:r.escrito},o);return}n!==a.tipo&&this.reportar("SEM027",{...s,esperado:a.tipo,recebido:A(n)},o);return}ge(a.tipo,n)||this.reportar("SEM027",{...s,esperado:a.tipo,recebido:A(n)},o)}chamadaEmbutida(e,a,o,n,t,s){s==="comando"&&this.reportar("SEM031",{nome:a},e);let r=o.find(u=>u.args.length===n.length);if(!r){let u=o.map(p=>p.args.length),h=u.length===1?String(u[0]):`${u.slice(0,-1).join(", ")} ou ${u.at(-1)}`;return this.reportar("SEM009",{nome:a,esperado:h,recebido:n.length},e),o[0].res(...t.map(p=>p==="erro"?"inteiro":p))}let c=!0;return r.args.forEach((u,h)=>{let p=t[h];if(p==="erro"){c=!1;return}if(!ye[u].casa(p)){c=!1;let x=X(p)&&u!=="V";this.reportar(x?"SEM028":"SEM027",{nome:a,posicao:h+1,esperado:ye[u].desc,recebido:A(p)},n[h])}}),!c&&t.includes("erro")?"erro":r.res(...t)}};function Ae(i,{maxErros:e=ta}={}){let a=new Ee(e);a.analisar(i);let o=a.erros.sort((s,r)=>(s.inicio??0)-(r.inicio??0)),n=o.length>e,t=o.slice(0,e);return{erros:t,ok:t.length===0,truncado:n,simbolos:a.simbolos}}var we=Object.freeze({maxPassos:5e6,maxMs:5e3,maxRecursao:400,maxElementosVetor:1e5,maxCelulasMatriz:1e6,maxLinhasSaida:1e4,maxLinhasEntrada:1e3,maxCaracteresSaida:1e6,maxTamanhoTexto:1e6}),_a=Number.MAX_SAFE_INTEGER,ie=i=>Number.isSafeInteger(i),te=i=>/[\ud800-\udfff]/.test(i),qe=i=>te(i)?Array.from(i).length:i.length,da=(i,e)=>te(i)?Array.from(i)[e]:i[e];function oe(i,e){if(!te(i)&&!te(e))return i<e?-1:i>e?1:0;let a=Array.from(i),o=Array.from(e);for(let n=0;n<Math.min(a.length,o.length);n++){let t=a[n].codePointAt(0)-o[n].codePointAt(0);if(t!==0)return t<0?-1:1}return a.length===o.length?0:a.length<o.length?-1:1}function je(i){if(i===0)return"0.0";let a=Number(i.toPrecision(12)).toLocaleString("en-US",{useGrouping:!1,maximumFractionDigits:20});return a.includes(".")||(a+=".0"),a}function Oe(i,e){switch(e){case"inteiro":return String(i);case"real":return je(i);case"logico":return i?"verdadeiro":"falso";default:return String(i)}}var ma=/^[+-]?\d+$/,la=/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/;function Se(i,e){let a=i.replace(/\r?\n$/,""),o=a.trim();switch(e){case"inteiro":{if(!ma.test(o))return{ok:!1};let n=Number(o);return ie(n)?{ok:!0,valor:n===0?0:n}:{ok:!1}}case"real":{if(!la.test(o))return{ok:!1};let n=Number(o.replace(",","."));return Number.isFinite(n)?{ok:!0,valor:n===0?0:n}:{ok:!1}}case"texto":return{ok:!0,valor:a};case"caractere":{let n=Array.from(a)[0];return n===void 0?{ok:!1}:{ok:!0,valor:n}}case"logico":{let n=o.toLowerCase();return n==="verdadeiro"||n==="falso"?{ok:!0,valor:n==="verdadeiro"}:{ok:!1}}default:return{ok:!1}}}function ua(i,e){let a=1,o=i,n=e;for(;;){if(n%2===1&&(a*=o,!ie(a)))return null;if(n=Math.floor(n/2),n===0)break;if(o*=o,!ie(o))return null}return a}function pa(i,e){let a=i<0?-1:1,o=Math.abs(i),n=+`${Math.round(+`${o}e${e}`)}e${-e}`,t=Number.isFinite(n)&&!String(o).includes("e")?n:Math.round(o*10**e)/10**e;return a*t===0?0:a*t}function va(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}}var ne=Object.freeze({k:"interrompa"}),re=Object.freeze({k:"continue"}),se=class extends Error{constructor(e){super(e.mensagem),this.erro=e}},ha=["esquerda","direita","operando","base","indice"],Ce=class{constructor(e,a){this.ast=e,this.lim={...we,...a.limites??{}},this.agora=a.agora??(()=>performance.now()),this.emitirPassos=!!a.emitirPassos,this.aleatorio=va(a.semente??Date.now()&4294967295),this.inicio=this.agora(),this.passos=0,this.profundidade=0,this.linhasSaida=0,this.caracteresSaida=0,this.linhasEntrada=0,this.frame=new Map,this.consts=new Map,this.posAtual={},this.subAtual=null,this.ultimaChamada=null,this.cacheChamada=new WeakMap}falhar(e,a={},o=null){let n=o?.pos??this.posAtual;throw new se(z(e,{linha:n.linha,...a},n))}contar(e){e.pos&&(this.posAtual=e.pos),++this.passos>this.lim.maxPassos&&this.falhar("EXE004",{passos:this.lim.maxPassos}),(this.passos&1023)===0&&this.agora()-this.inicio>this.lim.maxMs&&this.falhar("EXE011",{segundos:this.lim.maxMs/1e3})}registrarSaida(e){this.caracteresSaida+=e.length,this.caracteresSaida>this.lim.maxCaracteresSaida&&this.falhar("EXE012",{recurso:`sa\xEDda (${this.lim.maxCaracteresSaida} caracteres)`});for(let a=e.indexOf(`
`);a!==-1;a=e.indexOf(`
`,a+1))++this.linhasSaida>this.lim.maxLinhasSaida&&this.falhar("EXE012",{recurso:`linhas de sa\xEDda (${this.lim.maxLinhasSaida})`})}inteiro(e,a){return ie(e)||this.falhar("EXE008",{},a),e===0?0:e}real(e,a){return Number.isFinite(e)||this.falhar("EXE013",{},a),e===0?0:e}caixa(e){let a=this.frame.get(e);return a||(a={v:void 0},this.frame.set(e,a)),a}ler(e){let a=e.simbolo,o=a.classe==="constante"?this.consts.get(a):this.frame.get(a)?.v;return o===void 0&&this.falhar("EXE003",{nome:e.escrito,linha:e.pos.linha},e),o}raizNome(e){let a=e;for(;a.tipo==="Indice";)a=a.base;return a.escrito??a.nome}indexar(e,a,o){let n=this.raizNome(e),t=typeof a=="string"?qe(a):a.length;if((o<0||o>=t)&&this.falhar("EXE002",{indice:o,nome:n,tamanho:t,ultimo:t-1},e),typeof a=="string")return da(a,o);let s=a[o];return s===void 0&&this.falhar("EXE003",{nome:`${n}[${o}]`,linha:e.pos.linha},e),s}criarArray(e,a){let[o,n]=e;return n===void 0?(o>this.lim.maxElementosVetor&&this.falhar("EXE012",{recurso:`elementos de vetor (${this.lim.maxElementosVetor})`},a),new Array(o)):(o*n>this.lim.maxCelulasMatriz&&this.falhar("EXE012",{recurso:`c\xE9lulas de matriz (${this.lim.maxCelulasMatriz})`},a),Array.from({length:o},()=>new Array(n)))}snapshot(){let e=(o,n)=>o===void 0?null:Array.isArray(o)?Array.from(o,t=>e(t,n.slice(0,-2))):Oe(o,n),a=[];for(let[o,n]of this.frame)a.push({nome:o.escrito,tipo:o.tipo,valor:e(n.v,o.tipo)});return a}temChamada(e){if(!e||typeof e!="object")return!1;let a=this.cacheChamada.get(e);return a!==void 0||(a=e.tipo==="Chamada"&&!e.embutida||ha.some(o=>this.temChamada(e[o]))||(e.argumentos??[]).some(o=>this.temChamada(o)),this.cacheChamada.set(e,a)),a}valor(e){switch(e.tipo){case"Literal":return e.valor;case"Identificador":return this.ler(e);case"Indice":return this.indexar(e,this.valor(e.base),this.valor(e.indice));case"Unaria":return this.unaria(e,this.valor(e.operando));case"Binaria":{let a=e.operador,o=this.valor(e.esquerda);return a==="e"?o?this.valor(e.direita):!1:a==="ou"?o?!0:this.valor(e.direita):this.operar(e,o,this.valor(e.direita))}case"Chamada":return this.embutida(e,e.argumentos.map(a=>this.valor(a)));default:return this.falhar("EXE003",{nome:"?"},e)}}*valorG(e){if(!this.temChamada(e))return this.valor(e);switch(e.tipo){case"Indice":{let a=yield*this.valorG(e.base);return this.indexar(e,a,yield*this.valorG(e.indice))}case"Unaria":return this.unaria(e,yield*this.valorG(e.operando));case"Binaria":{let a=e.operador,o=yield*this.valorG(e.esquerda);return a==="e"?o?yield*this.valorG(e.direita):!1:a==="ou"?o?!0:yield*this.valorG(e.direita):this.operar(e,o,yield*this.valorG(e.direita))}case"Chamada":{if(!e.embutida)return yield*this.chamar(e);let a=[];for(let o of e.argumentos)a.push(yield*this.valorG(o));return this.embutida(e,a)}default:return this.valor(e)}}unaria(e,a){return e.operador==="nao"?!a:e.tipoResolvido==="inteiro"?this.inteiro(-a,e):this.real(-a,e)}operar(e,a,o){let n=e.tipoResolvido;switch(e.operador){case"+":return n==="texto"?(a.length+o.length>this.lim.maxTamanhoTexto&&this.falhar("EXE012",{recurso:`tamanho de texto (${this.lim.maxTamanhoTexto} caracteres)`},e),a+o):n==="inteiro"?this.inteiro(a+o,e):this.real(a+o,e);case"-":return n==="inteiro"?this.inteiro(a-o,e):this.real(a-o,e);case"*":return n==="inteiro"?this.inteiro(a*o,e):this.real(a*o,e);case"/":return o===0&&this.falhar("EXE001",{},e),this.real(a/o,e);case"div":return o===0&&this.falhar("EXE001",{},e),this.inteiro((a-a%o)/o,e);case"%":return o===0&&this.falhar("EXE001",{},e),this.inteiro(a%o,e);case"^":return this.potencia(e,a,o,n);case"=":return a===o;case"!=":return a!==o;case"<":return typeof a=="string"?oe(a,o)<0:a<o;case">":return typeof a=="string"?oe(a,o)>0:a>o;case"<=":return typeof a=="string"?oe(a,o)<=0:a<=o;case">=":return typeof a=="string"?oe(a,o)>=0:a>=o;default:return this.falhar("EXE003",{nome:"?"},e)}}potencia(e,a,o,n){if(n==="inteiro"){o<0&&this.falhar("EXE009",{base:a,expoente:o},e);let t=ua(a,o);return t===null&&this.falhar("EXE008",{},e),t}return this.real(a**o,e)}embutida(e,a){let[o,n,t]=a,s=r=>e.argumentos[r]?.tipoResolvido;switch(e.nome){case"abs":return Math.abs(o);case"raiz":return o<0&&this.falhar("EXE007",{valor:o},e),Math.sqrt(o);case"potencia":return this.potencia(e,o,n,e.tipoResolvido);case"arredonda":return a.length===2?pa(o,n):this.inteiro(Math.sign(o)*Math.round(Math.abs(o)),e);case"trunca":return this.inteiro(Math.trunc(o),e);case"piso":return this.inteiro(Math.floor(o),e);case"teto":return this.inteiro(Math.ceil(o),e);case"maximo":return Math.max(o,n);case"minimo":return Math.min(o,n);case"aleatorio":{let[r,c]=o<=n?[o,n]:[n,o];return r+Math.floor(this.aleatorio()*(c-r+1))}case"tamanho":return typeof o=="string"?qe(o):o.length;case"maiusculo":return o.toUpperCase();case"minusculo":return o.toLowerCase();case"posicao":{let r=o.indexOf(n);return r<0?-1:qe(o.slice(0,r))}case"copia":{let r=Array.from(o);return(n<0||n>r.length)&&this.falhar("EXE002",{indice:n,nome:"texto",tamanho:r.length,ultimo:r.length-1},e),r.slice(n,n+Math.max(t,0)).join("")}case"como_inteiro":{if(typeof o=="string"){let r=Se(o,"inteiro");return r.ok||this.falhar("EXE006",{texto:o,tipo:"inteiro"},e),r.valor}return this.inteiro(Math.trunc(o),e)}case"como_real":{if(typeof o=="string"){let r=Se(o,"real");return r.ok||this.falhar("EXE006",{texto:o,tipo:"real"},e),r.valor}return o}case"como_texto":return Oe(o,s(0));default:return this.falhar("EXE003",{nome:e.nome},e)}}*alvoBox(e){if(e.tipo==="Identificador")return this.caixa(e.simbolo);let a=[],o=e;for(;o.tipo==="Indice";)a.unshift(o.indice),o=o.base;let n=this.ler(o),t=0;for(let c=0;c<a.length;c++)t=yield*this.valorG(a[c]),(t<0||t>=n.length)&&this.falhar("EXE002",{indice:t,nome:o.escrito,tamanho:n.length,ultimo:n.length-1},a[c]),c<a.length-1&&(n=n[t]);let s=n,r=t;return{get v(){return s[r]},set v(c){s[r]=c}}}*chamar(e){let a=e.simbolo.decl,o=e.simbolo.escrito,n=new Map;for(let r=0;r<a.parametros.length;r++){let c=a.parametros[r],u=e.argumentos[r];c.ref&&c.dimensoes===0?n.set(c.simbolo,yield*this.alvoBox(u)):n.set(c.simbolo,{v:yield*this.valorG(u)})}this.contar(e),this.profundidade>=this.lim.maxRecursao&&this.falhar("EXE005",{nome:o,limite:this.lim.maxRecursao},e),this.ultimaChamada=o;let t=this.frame,s=this.subAtual;this.frame=n,this.subAtual=o,this.profundidade++;try{let r=yield*this.bloco(a.corpo);return r&&r.k==="retorne"?r.valor:void 0}finally{this.profundidade--,this.frame=t,this.subAtual=s}}*bloco(e){for(let a of e?.comandos??[]){let o=yield*this.comando(a);if(o)return o}}*comando(e){switch(this.contar(e),this.emitirPassos&&(yield{tipo:"passo",linha:e.pos.linha,variaveis:this.snapshot()}),e.tipo){case"DeclaracaoVariavel":yield*this.declarar(e);return;case"Constante":this.consts.set(e.simbolo,yield*this.valorG(e.valor));return;case"Atribuicao":{let a=yield*this.alvoBox(e.alvo);a.v=yield*this.valorG(e.valor);return}case"Leia":{for(let a of e.alvos){let o=yield*this.alvoBox(a),n=yield*this.nomeDoAlvo(a);o.v=yield*this.lerValor(n,a.tipoResolvido,e)}return}case"Escreva":{let a="";for(let o of e.itens)a+=Oe(yield*this.valorG(o),o.tipoResolvido);e.quebra&&(a+=`
`),this.registrarSaida(a),yield{tipo:"saida",texto:a};return}case"Se":return(yield*this.valorG(e.condicao))?yield*this.bloco(e.entao):e.senao?yield*this.bloco(e.senao):void 0;case"Escolha":{let a=yield*this.valorG(e.expressao);for(let o of e.casos)for(let n of o.valores)if((yield*this.valorG(n))===a)return yield*this.bloco(o.corpo);return e.outro?yield*this.bloco(e.outro):void 0}case"Enquanto":for(;yield*this.valorG(e.condicao);){this.contar(e);let a=yield*this.bloco(e.corpo);if(a===ne)break;if(a&&a!==re)return a}return;case"Repita":do{this.contar(e);let a=yield*this.bloco(e.corpo);if(a===ne)break;if(a&&a!==re)return a}while(!(yield*this.valorG(e.condicao)));return;case"Para":return yield*this.para(e);case"Interrompa":return ne;case"Continue":return re;case"Retorne":return{k:"retorne",valor:e.valor?yield*this.valorG(e.valor):void 0};case"ChamadaComando":e.chamada.embutida||(yield*this.chamar(e.chamada));return;default:return}}*para(e){let a=this.caixa(e.variavel.simbolo),o=yield*this.valorG(e.inicio),n=yield*this.valorG(e.fim),t=e.passo?yield*this.valorG(e.passo):1;for(t===0&&this.falhar("EXE015",{},e.passo??e),a.v=o;t>0?a.v<=n:a.v>=n;){this.contar(e);let s=yield*this.bloco(e.corpo);if(s===ne)break;if(s&&s!==re)return s;a.v=this.inteiro(a.v+t,e)}}*declarar(e){for(let a of e.declaradores){let o=a.tamanhos??[],n;if(o.length===0)n=a.inicial?yield*this.valorG(a.inicial):void 0;else if(n=this.criarArray(o,a),a.inicial){let t=a.inicial.itens;for(let s=0;s<t.length;s++)if(o.length===1)n[s]=yield*this.valorG(t[s]);else for(let r=0;r<t[s].itens.length;r++)n[s][r]=yield*this.valorG(t[s].itens[r])}this.frame.set(a.simbolo,{v:n})}}*nomeDoAlvo(e){return e.tipo==="Identificador"?e.escrito:`${yield*this.nomeDoAlvo(e.base)}[${yield*this.valorG(e.indice)}]`}*lerValor(e,a,o){for(;;){++this.linhasEntrada>this.lim.maxLinhasEntrada&&this.falhar("EXE012",{recurso:`linhas de entrada (${this.lim.maxLinhasEntrada})`},o);let n=this.agora(),t=yield{tipo:"entrada",nome:e,tipoDado:a,linha:o.pos.linha};this.inicio+=this.agora()-n,t==null&&this.falhar("EXE014",{nome:e},o);let s=Se(String(t),a);if(s.ok)return s.valor;yield{tipo:"entrada-invalida",erro:z("EXE010",{digitado:String(t).replace(/\r?\n$/,""),nome:e,tipo:a},o.pos)}}}*rodar(){for(let e of this.ast.constantes??[])this.consts.set(e.simbolo,yield*this.valorG(e.valor));yield*this.bloco(this.ast.principal)}};function*Qe(i,e={}){let a=new Ce(i,e);try{yield*a.rodar(),yield{tipo:"fim",passos:a.passos}}catch(o){if(o instanceof se)yield{tipo:"erro",erro:o.erro,passos:a.passos};else if(o instanceof RangeError&&/call stack/i.test(o.message))yield{tipo:"erro",erro:z("EXE005",{nome:a.ultimaChamada??"programa",limite:a.lim.maxRecursao,linha:a.posAtual.linha},a.posAtual),passos:a.passos};else throw o}}function Ie(i,{entradas:e=[],...a}={}){let o=e.map(String),n={ok:!0,saida:"",erro:null,avisos:[],passos:0,entradasUsadas:0,rastro:[]},t=Qe(i,a),s=t.next();for(;!s.done;){let r=s.value,c;switch(r.tipo){case"saida":n.saida+=r.texto;break;case"entrada":c=o.shift(),c!==void 0&&n.entradasUsadas++;break;case"entrada-invalida":n.avisos.push(r.erro);break;case"passo":n.rastro.push({linha:r.linha,variaveis:r.variaveis});break;case"erro":n.ok=!1,n.erro=r.erro,n.passos=r.passos;break;case"fim":n.passos=r.passos;break;default:break}s=t.next(c)}return n}function fa(i=_e()){let e=Ve(i);function a(n,t={}){let s=e.analisar(n,t);if(!s.ok)return{ast:s.ast,tokens:s.tokens,modo:s.modo,erros:s.erros,ok:!1,truncado:s.truncado,fase:"sintaxe",simbolos:[]};let r=Ae(s.ast,t.maxErros===void 0?void 0:{maxErros:t.maxErros});return{ast:s.ast,tokens:s.tokens,modo:s.modo,erros:r.erros,ok:r.ok,truncado:r.truncado,fase:"semantica",simbolos:r.simbolos}}function o(n,t={}){let s=a(n,t.modo?{modo:t.modo}:{});return s.ok?{...Ie(s.ast,t),fase:"execucao",erros:[]}:{ok:!1,fase:s.fase,erros:s.erros,saida:"",erro:null,avisos:[],passos:0,entradasUsadas:0,rastro:[]}}return{compilar:a,executar:o,lexer:i,parser:e}}var Xe=()=>fa();var ce=he(),Q=Xe(),Ge=new Map(ce.entradas.map(i=>[i.id,i])),Ba=Q.compilar,Ha=Q.executar,xa=i=>Q.lexer.tokenizar(i,{incluirComentarios:!0}),Ja=Q.lexer.sugerir,Wa=Q.lexer.palavrasReservadas,Za=i=>Ge.get(i);function ga(i,e){let o=xa(i).tokens.filter(r=>r.tipo!==d.NOVA_LINHA&&r.tipo!==d.FIM&&r.tipo!==d.COMENTARIO),n=o.find(r=>r.inicio<=e&&e<=r.fim&&(e<r.fim||!o.some(c=>c.inicio===r.fim&&c.inicio<=e))),t=r=>r?ce.indice.porToken[r.valor]?.[0]?.id:void 0,s=n&&(n.tipo===d.PALAVRA_CHAVE||n.tipo===d.OPERADOR||n.tipo===d.DELIMITADOR||n.embutida)?t(n):void 0;if(!(!s&&n===void 0&&o.length===0)){if(!s){let r=(n??o.findLast(c=>c.inicio<=e))?.linha;s=t(o.find(c=>c.linha===r&&c.tipo===d.PALAVRA_CHAVE))}return s?Ge.get(s):void 0}}function Ka(i,{nivelMaximo:e=99,limite:a=12}={}){let o=T(i);if(!o)return[];let n=ce.autocomplete.filter(r=>r.nivel<=e),t=n.filter(r=>T(r.rotulo).startsWith(o));if(t.length>0)return t.slice(0,a);let s=Q.lexer.sugerir(i);return s?n.filter(r=>T(r.rotulo).startsWith(s)).slice(0,a):[]}function Ya(i,e){let a=i.inicio!=null?ga(e,i.inicio):void 0,o=a?.errosComuns?.find(t=>t.tipoErro===(i.tipo==="sintaxe"?"sintaxe":i.tipo));return[{nivel:1,titulo:"Pense nisto",texto:`Releia a linha ${i.linha}. O que o computador esperava encontrar ali?`},{nivel:2,titulo:"Uma dica",texto:i.dica},a&&{nivel:3,titulo:`Entenda o comando ${a.nome}`,texto:o?`${o.erro} ${o.dica}`:a.resumo,entradaId:a.id},a&&{nivel:4,titulo:"Um exemplo parecido",texto:a.exemplo.explicacao??"",codigo:a.exemplo.codigo,entradaId:a.id}].filter(Boolean)}var eo={engine:"0.3.0",linguagem:ce.meta?.versao??null};export{we as LIMITES_PADRAO,d as T,Ae as analisarSemantica,ce as biblioteca,De as catalogoDeErros,Ba as compilar,Qe as criarExecucao,Ya as dicasDoErro,ga as entradaNaPosicao,Za as entradaPorId,Ie as executarAst,Ha as executarCodigo,je as formatarReal,A as nomeDoTipo,Wa as palavrasReservadas,Ja as sugerirPalavra,Ka as sugestoes,xa as tokenizar,eo as versao};
