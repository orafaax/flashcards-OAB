import type { CardRevisao } from '../data/revisao';
import { embaralhar } from './sorteio';

// Nas descrições dos cards, {resposta|errada1|errada2} marca uma palavra-chave.
// Ela aparece em negrito no flash card, vira lacuna no modo "Completar" e, no modo
// "Certo ou errado", pode ser trocada por uma das erradas. Sem chaves, números com
// unidade ("30 dias", "2/3", "10%") viram lacunas automaticamente.

export type Trecho = { t: 'txt'; s: string } | { t: 'lac'; certo: string; erradas: string[] };

const NUM = /(\d+(?:[.,]\d+)?\/\d+|\d+(?:[.,]\d+)?\s?(?:%|dias?(?: úteis)?|anos?|meses|mês|horas?|anuidades?|minutos?|salários?(?: mínimos?)?))/g;

const cache = new Map<string, Trecho[]>();

export function trechos(desc: string): Trecho[] {
  const salvo = cache.get(desc);
  if (salvo) return salvo;
  const out: Trecho[] = [];
  const marcado = desc.includes('{');
  const re = marcado ? /\{([^}]+)\}/g : NUM;
  let ult = 0;
  for (const m of desc.matchAll(re)) {
    if (m.index! > ult) out.push({ t: 'txt', s: desc.slice(ult, m.index) });
    const [certo, ...erradas] = (marcado ? m[1] : m[0]).split('|').map((x) => x.trim());
    out.push({ t: 'lac', certo, erradas });
    ult = m.index! + m[0].length;
  }
  if (ult < desc.length) out.push({ t: 'txt', s: desc.slice(ult) });
  cache.set(desc, out);
  return out;
}

/** Texto sem as marcações. */
export function textoLimpo(desc: string) {
  return trechos(desc).map((x) => (x.t === 'txt' ? x.s : x.certo)).join('');
}

export function temLacuna(c: CardRevisao) {
  return trechos(c.desc).some((x) => x.t === 'lac');
}

// ---------- distratores ----------

const UNIDADES: Record<string, [string, string]> = {
  dia: ['dia', 'dias'], 'dia útil': ['dia útil', 'dias úteis'], ano: ['ano', 'anos'], mês: ['mês', 'meses'],
  hora: ['hora', 'horas'], anuidade: ['anuidade', 'anuidades'], minuto: ['minuto', 'minutos'],
  salário: ['salário', 'salários'], 'salário mínimo': ['salário mínimo', 'salários mínimos'], '%': ['%', '%'],
};

function normUnidade(u: string) {
  const s = u.trim().toLowerCase();
  if (!s) return '';
  if (s === '%') return '%';
  if (s === 'meses' || s === 'mês') return 'mês';
  if (s.startsWith('dias úteis') || s === 'dia útil') return 'dia útil';
  if (s.startsWith('salários mínimos') || s === 'salário mínimo') return 'salário mínimo';
  return s.replace(/s$/, '');
}

function lerNumero(x: string): { v: number; u: string; fr: boolean } | null {
  const fr = x.match(/^(\d+)\/(\d+)$/);
  if (fr) return { v: Number(fr[1]) / Number(fr[2]), u: 'fração', fr: true };
  const m = x.match(/^(\d+(?:[.,]\d+)?)\s?(.*)$/);
  if (!m) return null;
  const u = normUnidade(m[2]);
  if (m[2] && !UNIDADES[u]) return null;
  return { v: Number(m[1].replace(',', '.')), u, fr: false };
}

function escrever(v: number, u: string) {
  const n = Number.isInteger(v) ? String(v) : String(v).replace('.', ',');
  if (!u) return n;
  if (u === '%') return `${n}%`;
  const [sg, pl] = UNIDADES[u];
  return `${n} ${v === 1 ? sg : pl}`;
}

const FRACOES = ['1/2', '1/3', '2/3', '1/4', '3/4', '1/5', '2/5', '3/5', '1/6', '1/8', '1/10', '1/12'];

/** Todas as lacunas do baralho, para servir de distratores. */
let indice: { d: string; certo: string }[] | null = null;
function lacunasDoBaralho(baralho: CardRevisao[]) {
  if (!indice) {
    indice = baralho.flatMap((c) =>
      trechos(c.desc).flatMap((x) => (x.t === 'lac' ? [{ d: c.d, certo: x.certo }] : [])),
    );
  }
  return indice;
}

function mesmaForma(a: string, b: string) {
  // evita misturar "STF" com uma frase longa: comprimento parecido
  return Math.abs(a.length - b.length) <= Math.max(6, a.length * 0.8);
}

/** Três alternativas erradas para a lacuna. */
export function distratores(l: Extract<Trecho, { t: 'lac' }>, card: CardRevisao, baralho: CardRevisao[], qtd = 3) {
  const fora = new Set([l.certo.toLowerCase()]);
  const out: string[] = [];
  const add = (x: string) => {
    const k = x.toLowerCase();
    if (out.length < qtd && x && !fora.has(k)) {
      fora.add(k);
      out.push(x);
    }
  };
  embaralhar(l.erradas).forEach(add);
  // Erradas escritas à mão são melhores que as sorteadas: se existirem, ficam só elas.
  if (out.length >= qtd || l.erradas.length > 0) return out;

  const num = lerNumero(l.certo);
  const todas = lacunasDoBaralho(baralho);
  if (num) {
    if (num.fr) {
      embaralhar(FRACOES).forEach(add);
      return out;
    }
    // Só valores da mesma unidade e de ordem de grandeza parecida (evita "210 anos").
    const perto = (x: number) => x >= num.v / 3 && x <= num.v * 3;
    const mesmos = todas.filter((x) => {
      const o = lerNumero(x.certo);
      return o && !o.fr && o.u === num.u && perto(o.v);
    });
    embaralhar(mesmos.map((x) => x.certo)).slice(0, 2).forEach(add);
    const v = num.v;
    const cand = [v + (v < 10 ? 1 : 5), v - (v <= 10 ? 1 : 5), v * 2, v / 2, v + (v < 10 ? 2 : 10), v - (v <= 20 ? 2 : 10)]
      .filter((x) => x > 0 && Number.isInteger(x) && x !== v && (num.u !== '%' || x <= 100));
    embaralhar(cand.slice(0, 4)).forEach((x) => add(escrever(x, num.u)));
    cand.slice(4).forEach((x) => add(escrever(x, num.u)));
    return out;
  }
  const textos = todas.filter((x) => !lerNumero(x.certo) && mesmaForma(x.certo, l.certo));
  const mesmaDisc = textos.filter((x) => x.d === card.d);
  embaralhar(mesmaDisc.map((x) => x.certo)).forEach(add);
  embaralhar(textos.map((x) => x.certo)).forEach(add);
  return out;
}

// ---------- exercícios ----------

export interface ExLacuna {
  card: CardRevisao;
  partes: Trecho[];
  /** índice do trecho escondido */
  alvo: number;
  opcoes: string[];
  correta: number;
}

export function montarLacuna(card: CardRevisao, baralho: CardRevisao[]): ExLacuna | null {
  const partes = trechos(card.desc);
  const idx = partes.map((x, i) => (x.t === 'lac' ? i : -1)).filter((i) => i >= 0);
  if (!idx.length) return null;
  const alvo = idx[Math.floor(Math.random() * idx.length)];
  const l = partes[alvo] as Extract<Trecho, { t: 'lac' }>;
  const erradas = distratores(l, card, baralho);
  if (erradas.length < 1) return null;
  const opcoes = embaralhar([l.certo, ...erradas]);
  return { card, partes, alvo, opcoes, correta: opcoes.indexOf(l.certo) };
}

export interface ExCertoErrado {
  card: CardRevisao;
  partes: Trecho[];
  /** trecho trocado (se a afirmação for falsa) */
  alvo: number;
  troca: string | null;
  verdadeira: boolean;
}

export function montarCertoErrado(card: CardRevisao, baralho: CardRevisao[]): ExCertoErrado | null {
  const partes = trechos(card.desc);
  const idx = partes.map((x, i) => (x.t === 'lac' ? i : -1)).filter((i) => i >= 0);
  if (!idx.length) return null;
  const alvo = idx[Math.floor(Math.random() * idx.length)];
  const verdadeira = Math.random() < 0.5;
  if (verdadeira) return { card, partes, alvo, troca: null, verdadeira };
  const [troca] = distratores(partes[alvo] as Extract<Trecho, { t: 'lac' }>, card, baralho, 1);
  if (!troca) return { card, partes, alvo, troca: null, verdadeira: true };
  return { card, partes, alvo, troca, verdadeira: false };
}
