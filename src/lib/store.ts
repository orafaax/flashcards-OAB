import { useEffect, useState } from 'react';
import { DISCIPLINAS } from '../data/disciplinas';
import { QUESTOES, porOrigem, type Origem, type Questao } from '../data/questoes';
import { REVISAO, type CardRevisao } from '../data/revisao';
import { embaralhar, ordenarPorPeso, sortearPonderado } from './sorteio';
import { temLacuna } from './lacunas';
import { agendar, chaveDia, DOMINADO_DIAS, hoje, type EstadoCard, type Nota } from './srs';

export interface Dia {
  /** respostas de cards de revisão */
  rev: number;
  /** respostas de revisão que não foram "Errei" */
  ok: number;
  /** cards novos vistos pela primeira vez */
  novos: number;
  /** questões respondidas */
  q?: number;
  /** questões acertadas */
  qok?: number;
}

export interface EstadoQuestao {
  /** vezes respondida */
  n: number;
  /** vezes acertada */
  ok: number;
  /** acertou na última vez? */
  ultima: boolean;
}

export interface ResultadoSessao {
  /** data/hora (ms) */
  em: number;
  filtro: string;
  total: number;
  acertos: number;
}

export type Sentido = 'desc' | 'termo';

export interface Progresso {
  v: 2;
  cards: Record<string, EstadoCard>;
  questoes: Record<string, EstadoQuestao>;
  sessoes: ResultadoSessao[];
  dias: Record<string, Dia>;
  config: { novosPorDia: number; sentido: Sentido };
}

const CHAVE = 'vade-cards:progresso';
const MAX_SESSOES = 50;

function vazio(): Progresso {
  return { v: 2, cards: {}, questoes: {}, sessoes: [], dias: {}, config: { novosPorDia: 15, sentido: 'desc' } };
}

export function validar(p: unknown): Progresso {
  const o = p as Omit<Partial<Progresso>, 'v'> & { v?: number };
  if (!o || typeof o !== 'object' || typeof o.dias !== 'object') {
    throw new Error('Arquivo de progresso inválido.');
  }
  const base = vazio();
  if (o.v === 1) {
    // Versão 1 tinha outros cards: mantém só o histórico de dias e o ajuste de novos por dia.
    return { ...base, dias: o.dias ?? {}, config: { ...base.config, novosPorDia: o.config?.novosPorDia ?? 15 } };
  }
  if (o.v !== 2) throw new Error('Arquivo de progresso inválido.');
  return {
    ...base,
    ...o,
    v: 2,
    cards: o.cards ?? {},
    questoes: o.questoes ?? {},
    sessoes: o.sessoes ?? [],
    config: { ...base.config, ...o.config },
  };
}

export function carregar(): Progresso {
  try {
    const bruto = localStorage.getItem(CHAVE);
    return bruto ? validar(JSON.parse(bruto)) : vazio();
  } catch {
    return vazio();
  }
}

function salvar(p: Progresso) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(p));
  } catch {
    /* armazenamento cheio ou bloqueado: segue só em memória */
  }
}

function diaAtual(p: Progresso): [string, Dia] {
  const chave = chaveDia(hoje());
  return [chave, p.dias[chave] ?? { rev: 0, ok: 0, novos: 0 }];
}

export function useProgresso() {
  const [p, setP] = useState<Progresso>(carregar);
  useEffect(() => salvar(p), [p]);

  useEffect(() => {
    const ouvir = (e: StorageEvent) => e.key === CHAVE && setP(carregar());
    window.addEventListener('storage', ouvir);
    return () => window.removeEventListener('storage', ouvir);
  }, []);

  function responderCard(card: CardRevisao, nota: Nota) {
    setP((atual) => {
      const [chave, d] = diaAtual(atual);
      const antes = atual.cards[card.id];
      return {
        ...atual,
        cards: { ...atual.cards, [card.id]: agendar(antes, nota, hoje()) },
        dias: {
          ...atual.dias,
          [chave]: { ...d, rev: d.rev + 1, ok: d.ok + (nota > 0 ? 1 : 0), novos: d.novos + (antes ? 0 : 1) },
        },
      };
    });
  }

  function responderQuestao(q: Questao, acertou: boolean) {
    setP((atual) => {
      const [chave, d] = diaAtual(atual);
      const e = atual.questoes[q.id] ?? { n: 0, ok: 0, ultima: false };
      return {
        ...atual,
        questoes: { ...atual.questoes, [q.id]: { n: e.n + 1, ok: e.ok + (acertou ? 1 : 0), ultima: acertou } },
        dias: { ...atual.dias, [chave]: { ...d, q: (d.q ?? 0) + 1, qok: (d.qok ?? 0) + (acertou ? 1 : 0) } },
      };
    });
  }

  function registrarSessao(r: ResultadoSessao) {
    setP((atual) => ({ ...atual, sessoes: [r, ...atual.sessoes].slice(0, MAX_SESSOES) }));
  }

  return { p, setP, responderCard, responderQuestao, registrarSessao };
}

// ---------- revisão ----------

function filtrar<T extends { d: string }>(lista: T[], filtro: Set<string> | null): T[] {
  return filtro ? lista.filter((c) => filtro.has(c.d)) : lista;
}

export function novosRestantesHoje(p: Progresso): number {
  const feitos = p.dias[chaveDia(hoje())]?.novos ?? 0;
  return Math.max(0, p.config.novosPorDia - feitos);
}

export function pendentes(p: Progresso, filtro: Set<string> | null, dia = hoje()) {
  const revisar: CardRevisao[] = [];
  const novos: CardRevisao[] = [];
  for (const c of filtrar(REVISAO, filtro)) {
    const e = p.cards[c.id];
    if (!e) novos.push(c);
    else if (e.due <= dia) revisar.push(c);
  }
  return { revisar, novos };
}

/** Sessão de revisão: cards vencidos + novos do dia, sorteados pelo peso do edital. */
export function montarSessaoRevisao(p: Progresso, filtro: Set<string> | null): CardRevisao[] {
  const { revisar, novos } = pendentes(p, filtro);
  const novosHoje = sortearPonderado(novos, novosRestantesHoje(p));
  const rev = ordenarPorPeso(revisar);
  if (!novosHoje.length) return rev;
  const fila: CardRevisao[] = [];
  const passo = Math.max(1, Math.floor(rev.length / novosHoje.length));
  let n = 0;
  rev.forEach((c, i) => {
    fila.push(c);
    if ((i + 1) % passo === 0 && n < novosHoje.length) fila.push(novosHoje[n++]);
  });
  return [...fila, ...novosHoje.slice(n)];
}

/** Estudar adiantado: próximos a vencer e novos, também ponderados. */
export function montarAdiantado(p: Progresso, filtro: Set<string> | null, qtd = 20): CardRevisao[] {
  const lista = filtrar(REVISAO, filtro);
  const dia = hoje();
  return sortearPonderado(lista, qtd, (c) => {
    const e = p.cards[c.id];
    if (!e) return 50; // novos
    return 40 - Math.min(40, e.due - dia); // vence logo = mais prioridade
  });
}

// ---------- treinos (lacuna / certo ou errado) ----------

/** Cards para os treinos: primeiro os vencidos e os que você errou, depois novos, depois o resto. */
export function montarTreino(p: Progresso, filtro: Set<string> | null, qtd = 15): CardRevisao[] {
  const dia = hoje();
  const lista = filtrar(REVISAO, filtro).filter(temLacuna);
  const prio = (c: CardRevisao) => {
    const e = p.cards[c.id];
    if (!e) return 1 + Math.random();
    if (e.due <= dia || e.interval === 0) return Math.random();
    return 2 + Math.random();
  };
  return sortearPonderado(lista, qtd, prio);
}

// ---------- questões ----------

export function montarSessaoQuestoes(
  p: Progresso,
  filtro: Set<string> | null,
  qtd: number,
  soErradas: boolean,
  origem: Origem = 'todas',
): Questao[] {
  let lista = porOrigem(filtrar(QUESTOES, filtro), origem);
  if (soErradas) lista = lista.filter((q) => p.questoes[q.id] && !p.questoes[q.id].ultima);
  // Prioridade dentro de cada disciplina: erradas por último > nunca feitas > acertadas.
  const prio = (q: Questao) => {
    const e = p.questoes[q.id];
    if (!e) return 2 + Math.random();
    return (e.ultima ? 0 : 3) + Math.random();
  };
  return sortearPonderado(lista, qtd, prio);
}

/** Ordem embaralhada das alternativas, para a letra certa não ficar sempre na mesma posição. */
export function ordemAlternativas(): number[] {
  return embaralhar([0, 1, 2, 3]);
}

// ---------- estatísticas ----------

export function resumoDisciplinas(p: Progresso, dia = hoje()) {
  return DISCIPLINAS.map((d) => {
    const cards = REVISAO.filter((c) => c.d === d.id);
    let vistos = 0, dominados = 0, vencidos = 0, respostas = 0, acertos = 0;
    for (const c of cards) {
      const e = p.cards[c.id];
      if (!e) continue;
      vistos++;
      if (e.interval >= DOMINADO_DIAS) dominados++;
      if (e.due <= dia) vencidos++;
      respostas += e.seen;
      acertos += e.correct;
    }
    const qs = QUESTOES.filter((q) => q.d === d.id);
    let qFeitas = 0, qResp = 0, qOk = 0;
    for (const q of qs) {
      const e = p.questoes[q.id];
      if (!e) continue;
      qFeitas++;
      qResp += e.n;
      qOk += e.ok;
    }
    return {
      ...d,
      total: cards.length, vistos, dominados, vencidos, respostas, acertos,
      qTotal: qs.length, qFeitas, qResp, qOk,
    };
  });
}

export function sequencia(p: Progresso, dia = hoje()): number {
  const ativo = (d: number) => {
    const r = p.dias[chaveDia(d)];
    return !!r && (r.rev > 0 || (r.q ?? 0) > 0);
  };
  let d = dia;
  if (!ativo(d)) d--; // ainda dá tempo de estudar hoje
  let n = 0;
  while (ativo(d)) {
    n++;
    d--;
  }
  return n;
}
