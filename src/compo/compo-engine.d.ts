/** Tipos do motor do COMPO (dist/compo-engine.js). */

export type TipoDado = 'inteiro' | 'real' | 'texto' | 'caractere' | 'logico';

/** Erro didático (léxico, sintático, semântico ou de execução). Textos em linguagem de aluno. */
export interface ErroCompo {
  /** Código estável: LEX001…, SIN001…, SEM001…, EXE001… */
  codigo: string;
  fase: 'lexico' | 'sintatico' | 'semantico' | 'execucao';
  tipo: 'sintaxe' | 'semantico' | 'execucao';
  titulo: string;
  /** O que aconteceu. */
  mensagem: string;
  /** Onde olhar / como pensar (nível 2 das dicas progressivas). */
  dica: string;
  /** Linha (1-based) e coluna (1-based) do problema; `inicio`/`fim` são deslocamentos 0-based no texto. */
  linha: number | null;
  coluna: number | null;
  inicio: number | null;
  fim: number | null;
  trecho: string;
}

export interface Token {
  tipo: 'PALAVRA_CHAVE' | 'IDENTIFICADOR' | 'INTEIRO' | 'REAL' | 'TEXTO' | 'CARACTERE' | 'LOGICO' | 'OPERADOR' | 'DELIMITADOR' | 'NOVA_LINHA' | 'COMENTARIO' | 'ERRO' | 'FIM';
  valor: unknown;
  texto: string;
  linha: number;
  coluna: number;
  inicio: number;
  fim: number;
  /** IDENTIFICADOR: é o nome de uma função embutida? */
  embutida?: boolean;
}

export interface Simbolo {
  nome: string;
  classe: 'variavel' | 'constante' | 'parametro' | 'funcao' | 'procedimento';
  /** 'inteiro', 'real'..., 'inteiro[]' (vetor), 'inteiro[][]' (matriz), 'vazio' */
  tipo: string;
  linha?: number;
  /** 'principal' ou o nome do subprograma */
  escopo: string;
}

export interface ResultadoCompilar {
  /** Árvore sintática (sempre existe). Só é executável se `ok`. */
  ast: unknown;
  tokens: Token[];
  modo: 'programa' | 'trecho';
  /** Erros da fase em que parou, ordenados por posição (no máximo 5). */
  erros: ErroCompo[];
  /** true: sintaxe e semântica sem erros. */
  ok: boolean;
  /** Houve mais erros do que os mostrados. */
  truncado: boolean;
  /** Onde a análise parou: 'sintaxe' (lexer/parser) ou 'semantica'. A semântica só roda sem erros de sintaxe. */
  fase: 'sintaxe' | 'semantica';
  simbolos: Simbolo[];
}

export interface OpcoesCompilar {
  modo?: 'auto' | 'programa' | 'trecho';
}

export interface Limites {
  maxPassos: number;
  maxMs: number;
  maxRecursao: number;
  maxElementosVetor: number;
  maxCelulasMatriz: number;
  maxLinhasSaida: number;
  maxLinhasEntrada: number;
  maxCaracteresSaida: number;
  maxTamanhoTexto: number;
}

export interface OpcoesExecucao {
  limites?: Partial<Limites>;
  /** Semente de `aleatorio` (reprodutível). */
  semente?: number;
  /** Emite um evento 'passo' antes de cada comando (modo passo a passo). */
  emitirPassos?: boolean;
  /** Relógio injetável (ms), para testes. */
  agora?: () => number;
}

export interface VariavelEmExecucao {
  nome: string;
  tipo: string;
  /** Texto pronto para exibir; `null` = sem valor ainda; vetores/matrizes viram arrays (aninhados). */
  valor: string | null | Array<unknown>;
}

export type EventoExecucao =
  | { tipo: 'saida'; texto: string }
  /** O programa está PAUSADO: responda com `execucao.next(linhaDigitada)`. */
  | { tipo: 'entrada'; nome: string; tipoDado: TipoDado; linha: number }
  | { tipo: 'entrada-invalida'; erro: ErroCompo }
  | { tipo: 'passo'; linha: number; variaveis: VariavelEmExecucao[] }
  | { tipo: 'fim'; passos: number }
  | { tipo: 'erro'; erro: ErroCompo; passos: number };

/** Gerador de eventos. Use `execucao.next()` e, após um evento 'entrada', `execucao.next(texto)`. */
export function criarExecucao(ast: unknown, opcoes?: OpcoesExecucao): Generator<EventoExecucao, void, string | undefined>;

export interface ResultadoExecutar {
  ok: boolean;
  /** 'sintaxe' ou 'semantica': nada foi executado e `erros` explica; 'execucao': o programa rodou. */
  fase: 'sintaxe' | 'semantica' | 'execucao';
  erros: ErroCompo[];
  saida: string;
  /** Erro fatal de execução, ou null. */
  erro: ErroCompo | null;
  /** Entradas inválidas (EXE010). */
  avisos: ErroCompo[];
  passos: number;
  entradasUsadas: number;
  rastro: Array<{ linha: number; variaveis: VariavelEmExecucao[] }>;
}

export interface OpcoesExecutarCodigo extends OpcoesExecucao {
  /** Uma linha por `leia`. */
  entradas?: string[];
  modo?: 'auto' | 'programa' | 'trecho';
}

export function compilar(fonte: string, opcoes?: OpcoesCompilar): ResultadoCompilar;
export function executarCodigo(fonte: string, opcoes?: OpcoesExecutarCodigo): ResultadoExecutar;
export function executarAst(ast: unknown, opcoes?: OpcoesExecutarCodigo): ResultadoExecutar;
export function tokenizar(fonte: string): { tokens: Token[]; erros: ErroCompo[]; ok: boolean };
export function sugerirPalavra(palavra: string): string | null;
export const palavrasReservadas: string[];
export function formatarReal(x: number): string;
export const LIMITES_PADRAO: Readonly<Limites>;

/* ------------------------- biblioteca de comandos ------------------------- */

export interface EntradaBiblioteca {
  /** 'se', 'leia', 'abs', 'inicio-fim'... */
  id: string;
  /** Nome para exibir: 'SE', 'LEIA'. */
  nome: string;
  categoria: string;
  tipo: string;
  /** 1 Aprendiz · 2 Codificador · 3 Dev Ninja · 4 Dev Samurai · 5 Dev Jedi · 6 Mestre dos Algoritmos */
  nivel: number;
  nivelNome: string;
  status: 'mvp' | 'v2';
  tokens: Array<{ token: string; papel: string; aliases: string[] }>;
  /** Estrutura do comando, em texto (pode ter várias linhas). */
  sintaxe: string;
  /** "O que faz?" */
  resumo: string;
  descricao: string;
  funcionalidades: string[];
  exemplo: { codigo: string; explicacao?: string };
  exemplosExtras: Array<{ titulo: string; codigo: string; explicacao?: string }>;
  /** "O que acontece?" */
  oQueAcontece: string;
  /** "Conceito relacionado" */
  conceito: string;
  errosComuns: Array<{ erro: string; tipoErro: 'sintaxe' | 'semantico' | 'logico' | 'conceitual' | 'estrategia'; dica: string }>;
  equivalentes?: { c?: string; pascal?: string };
  relacionados?: string[];
  snippets?: Array<{ rotulo: string; texto: string }>;
}

export interface ItemAutocomplete {
  rotulo: string;
  /** Sintaxe de snippet: `${1:valor}` são pontos de parada e `$0` a posição final. */
  insertText: string;
  eSnippet: boolean;
  categoria: string;
  detalhe: string;
  entradaId: string;
  nivel: number;
  status: 'mvp' | 'v2';
}

export interface Biblioteca {
  meta: Record<string, unknown>;
  palavrasReservadas: string[];
  funcoesEmbutidas: string[];
  entradas: EntradaBiblioteca[];
  indice: {
    porToken: Record<string, Array<{ id: string; papel: string; forma: string; canonico: string }>>;
    porCategoria: Record<string, string[]>;
    porNivel: Record<string, string[]>;
  };
  autocomplete: ItemAutocomplete[];
}
export const biblioteca: Biblioteca;
export function entradaPorId(id: string): EntradaBiblioteca | undefined;
/** Entrada que explica o que está sob o cursor (`posicao` = deslocamento 0-based no texto). */
export function entradaNaPosicao(fonte: string, posicao: number): EntradaBiblioteca | undefined;
export function sugestoes(prefixo: string, opcoes?: { nivelMaximo?: number; limite?: number }): ItemAutocomplete[];

export interface DicaProgressiva {
  nivel: 1 | 2 | 3 | 4;
  titulo: string;
  texto: string;
  codigo?: string;
  entradaId?: string;
}
/** Dicas progressivas (níveis 1–4) para um erro. O nível 5 (solução) NÃO é fornecido de propósito. */
export function dicasDoErro(erro: ErroCompo, fonte: string): DicaProgressiva[];

export const catalogoDeErros: { versao: string; erros: Array<Omit<ErroCompo, 'linha' | 'coluna' | 'inicio' | 'fim' | 'trecho'> & { implementado: boolean }> };
export const versao: { engine: string; linguagem: string | null };
