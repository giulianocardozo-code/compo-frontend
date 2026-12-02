# COMPO — Passo a passo: construir o frontend no Google AI Studio

**Tempo estimado:** 30 min para o primeiro app funcionando; 1 a 2 horas para as etapas 2 a 4.
**Você vai precisar de:** uma conta Google, uma conta GitHub (gratuita) e o arquivo `compo-frontend-kit.zip`.

## Como isso funciona (em 30 segundos)

O **motor** da linguagem (lexer, parser, análise semântica, interpretador, mensagens de erro e biblioteca de comandos) já está pronto e testado: é um único arquivo JavaScript, `compo-engine.js`, que roda direto no navegador, sem servidor. O AI Studio vai construir só a **interface** em volta dele. Como o AI Studio importa código **do GitHub**, o motor vai junto em um repositório.

```
Você ──► GitHub (repositório com o motor)
            │  Import from GitHub
            ▼
     AI Studio (Build) ──► interface React usando o motor ──► app publicado
```

---

## PARTE A — Preparar o repositório no GitHub (10 min)

1. Descompacte `compo-frontend-kit.zip`. Dentro há a pasta `compo-frontend/` com esta estrutura:
   ```
   compo-frontend/
     README.md
     PROMPT-AI-STUDIO.md        (os prompts; só para consulta)
     PASSO-A-PASSO.md           (este guia)
     docs/                      (especificação da linguagem e catálogo de erros, para a IA consultar)
     src/compo/
       compo-engine.js          (o motor; NÃO editar)
       compo-engine.d.ts        (contrato da API, a IA lê isto)
       exercicios.json          (6 desafios com casos de teste)
   ```
2. Acesse **github.com** → botão **New repository**. Nome sugerido: `compo-frontend`. Escolha **Public** (mais simples para o AI Studio importar; o repositório não contém nenhum dado seu nem segredos). Marque **Add a README file**? **Não** (o kit já tem README). Clique em **Create repository**.
3. Na página do repositório vazio, clique em **uploading an existing file** (ou **Add file → Upload files**).
4. Abra a pasta `compo-frontend/` no seu computador, selecione **todo o conteúdo** (inclusive as pastas `src` e `docs`) e arraste para a página do GitHub. Confira que as pastas aparecem com os caminhos corretos (`src/compo/compo-engine.js`, etc.).
5. Em **Commit changes**, clique em **Commit changes**.
6. Confirme no GitHub que `src/compo/compo-engine.js` aparece com cerca de **290 KB**. Se o arquivo estiver vazio ou muito menor, refaça o envio.

> **Se o upload por arrastar falhar** (o GitHub limita a 100 arquivos por envio e o kit tem menos de 15, então não deve): use **GitHub Desktop** ou a linha de comando (`git init`, `git add .`, `git commit`, `git push`).

---

## PARTE B — Criar o app no AI Studio (15 min)

1. Abra **aistudio.google.com** e entre com sua conta Google.
2. No menu lateral, abra o modo **Build**.
3. Na caixa de prompt, clique no ícone **+** (**Add files**) e escolha **Import from GitHub**. Autorize o AI Studio a acessar o GitHub se for pedido e selecione o repositório `compo-frontend`.
   - O objetivo é que o projeto comece **já com** a pasta `src/compo/` dentro.
   - *Se o menu + não mostrar "Import from GitHub"* ou a importação não funcionar, veja "Problemas comuns" (item 1) mais abaixo.
4. Abra o arquivo `PROMPT-AI-STUDIO.md`, copie **somente o Prompt 1** (o bloco entre as linhas de três crases) e cole na caixa de prompt do Build.
5. Se houver o seletor de plataforma, escolha **web app** (padrão).
6. Envie e aguarde. A IA vai gerar os arquivos; isso pode levar alguns minutos.
7. Quando o preview aparecer, abra a aba **Code** e confira **antes de qualquer outra coisa**:
   - a pasta `src/compo/` continua lá, com os 3 arquivos;
   - o tamanho de `compo-engine.js` continua grande (não foi substituído por um arquivo curto).
   Se algo foi alterado, use o prompt de conserto "A IA alterou o motor".

---

## PARTE C — Testar o resultado (checklist de aceite)

Faça cada teste no preview. Se algum falhar, copie o **comportamento observado** (o que aconteceu e o que deveria acontecer) e peça o conserto no chat do Build, uma coisa por vez.

| # | Teste | Resultado esperado |
|---|---|---|
| 1 | Clique em ▶ Executar com o código de exemplo; digite `20` | Mostra "Maior de idade" e "Programa finalizado." |
| 2 | Rode de novo e digite `15` | Mostra "Menor de idade" |
| 3 | Digite `lei` em uma linha nova | Autocomplete oferece `leia` |
| 4 | Digite `se` e aceite o modelo | Insere o `se ... entao ... fimse` com pontos de parada navegáveis com Tab |
| 5 | Apague o `entao` do `se` | Sublinhado vermelho; aba **Problemas** explica em português com 💡 |
| 6 | Coloque o cursor sobre `leia` | Painel direito mostra "O que faz?", "Estrutura", "Exemplo"... do LEIA |
| 7 | Escreva `enquanto verdadeiro faca` / `fimenquanto` e execute | Termina com erro didático (limite de passos); a página não trava |
| 8 | Em um `leia` de inteiro, digite `abc` | Aviso amarelo e o pedido se repete |
| 9 | Recarregue a página | Seu código volta |
| 10 | Escreva `escreva 1 / 0` e execute | Erro "Divisão por zero na linha 1" com dica |

Quando os 10 passarem, a **Etapa 1 está pronta**.

---

## PARTE D — Etapas seguintes (um prompt de cada vez)

Repita para cada etapa: cole o prompt → aguarde → confira a aba Code (motor intacto) → teste os critérios de aceite do próprio prompt.

1. **Prompt 2 — Exercícios e correção didática.** Teste: resolva o desafio "Soma de dois números", clique em ✓ Verificar e veja o feedback positivo; no desafio "Média e aprovação" use `>` em vez de `>=` e veja o 💡 guiar sem entregar a resposta.
2. **Prompt 3 — Passo a passo.** Teste no exemplo da idade: `idade` aparece como "?" até o `leia`.
3. **Prompt 4 — Progresso e níveis.** Teste: concluir o desafio 1 sem dicas rende 60 XP + 5 por comando novo; concluir de novo não soma de novo.
4. **Prompt 5 — Polimento** (opcional, mas recomendado antes de mostrar a alunos).

> **Dica de ouro:** se uma resposta da IA ficar ruim, em vez de pedir dez ajustes, use o histórico/versões do projeto (se o AI Studio oferecer) ou o botão de desfazer, volte ao último estado bom e reformule o pedido com mais precisão.

---

## PARTE E — Guardar e publicar

- **Sincronizar com o GitHub:** em **Settings → GitHub**, vincule o repositório `compo-frontend` (ou crie um novo). A sincronização é nos dois sentidos: o AI Studio pode enviar as alterações com mensagens de commit geradas e trazer de volta mudanças feitas fora dele. Faça isso **a cada etapa concluída** para ter pontos de restauração.
- **Baixar o código:** exporte o projeto como **ZIP** para abrir em um editor (VS Code) ou guardar uma cópia.
- **Publicar:** use o **deploy no Cloud Run** do próprio AI Studio para obter um endereço público (pode haver custo). Como o app é só front-end, também funciona em hospedagem estática gratuita (GitHub Pages, Netlify, Vercel): rode `npm install && npm run build` e publique a pasta de saída (`dist`).
- **Segredos:** este app **não usa chave de API**. Se a IA pedir ou criar uma, remova: o COMPO é 100% local.

---

## Problemas comuns

1. **Não achei "Import from GitHub" / não consegui importar.** Alternativas, da mais simples à mais trabalhosa:
   a. Confira se o repositório é **público** e se o AI Studio recebeu permissão ao GitHub.
   b. Comece o app **sem** o motor (cole o Prompt 1 normalmente), depois use **Settings → GitHub** para vincular o repositório `compo-frontend` e sincronizar, trazendo `src/compo/` para dentro do projeto. Confirme depois na aba Code.
   c. Último recurso: na aba **Code**, crie os arquivos `src/compo/compo-engine.js`, `compo-engine.d.ts` e `exercicios.json` e cole o conteúdo de cada um. O `compo-engine.js` é grande (≈ 290 KB, uma linha longa): cole com cuidado e confira o tamanho no final.
   (Os menus do AI Studio mudam com frequência; se algum nome for diferente do descrito aqui, procure o equivalente.)
2. **A IA mexeu em `src/compo/`** → prompt de conserto "A IA alterou o motor".
3. **A IA escreveu um interpretador próprio** → prompt "A IA reimplementou a lógica".
4. **Tela branca ou erro de import do `compo-engine.js`** → peça: "Mostre o erro exato do console e corrija o import de `./compo/compo-engine.js` sem alterar esse arquivo".
5. **A execução trava a aba** → prompt "A execução trava a página".
6. **Textos em inglês** → prompt "Textos em inglês apareceram".
7. **A IA começou a usar a API Gemini / pediu chave de API** → peça: "Remova qualquer uso da API Gemini. O app é 100% client-side e usa apenas o motor em src/compo."
8. **Respostas cortadas ou projeto incompleto** → peça: "Continue de onde parou e termine os arquivos faltantes; liste o que ainda falta".

---

## O que eu (Claude) posso fazer depois

- **Revisar o código gerado:** exporte o ZIP ou envie os arquivos principais e eu reviso contra os critérios (motor intacto, Worker, segurança, acessibilidade).
- **Ajustar o motor** se a interface precisar de algo novo (por exemplo, mais dicas, eventos extras, mais desafios com testes validados). Depois eu gero um novo `compo-engine.js` e você substitui só esse arquivo no repositório.
- **Próximas fases do projeto:** professor virtual mais completo (classificação de erro lógico/conceitual/estratégia), mais exercícios, backend e contas (autenticação, progresso na nuvem), `SECURITY.md` para a execução no servidor.

## Limites conhecidos desta versão (para você saber antes de mostrar a alunos)

- Progresso salvo **somente no navegador** de cada aluno (sem contas, sem sincronização entre dispositivos).
- Recursão limitada a **400 chamadas**; programas com mais que isso recebem uma mensagem explicativa.
- Há **6 desafios** (níveis 1 a 3). O XP total deles leva até "Dev Ninja"; os níveis seguintes exigem mais exercícios.
- A "correção" não entrega a solução (decisão pedagógica); o nível 5 de pista é só um aviso por enquanto.
