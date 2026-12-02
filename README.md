# COMPO — Frontend

Interface do COMPO (COMpilador de POrtuguês estruturado), construída no Google AI Studio sobre o motor da linguagem.

- `src/compo/compo-engine.js` — motor (lexer, parser, semântica, interpretador, biblioteca de comandos, mensagens de erro). **Não editar**: é gerado a partir do projeto do motor.
- `src/compo/compo-engine.d.ts` — contrato da API (tipos).
- `src/compo/exercicios.json` — desafios com casos de teste.
- `docs/` — especificação da linguagem (`LANGUAGE-SPEC.md`), catálogo de erros (`ERROS.md`), semântica e interpretador.
- `PROMPT-AI-STUDIO.md` e `PASSO-A-PASSO.md` — como construir a interface no AI Studio.

## API em 10 linhas

```js
import * as compo from './compo/compo-engine.js';

const r = compo.compilar(codigo);              // { ok, fase, erros[], ast, simbolos[] }
const exec = compo.criarExecucao(r.ast);       // gerador de eventos
let e = exec.next();                           // saida | entrada | entrada-invalida | passo | fim | erro
// em um evento 'entrada': e = exec.next('texto digitado')
compo.entradaNaPosicao(codigo, cursor);        // comando explicável sob o cursor
compo.sugestoes('lei');                        // autocomplete
compo.dicasDoErro(erro, codigo);               // dicas progressivas 1–4
```
