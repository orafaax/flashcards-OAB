import { useEffect, useState } from 'react';
import { CARDS, type Card } from '../data/cards';
import { DISCIPLINAS } from '../data/disciplinas';
import { agendar, chaveDia, DOMINADO_DIAS, hoje, type EstadoCard, type Nota } from './srs';

export interface Dia {
  /** respostas no dia */
  rev: number;
  /** respostas que não foram "Errei" */
  ok: number;
  /** cards novos vistos pela primeira vez */
  novos: number;
}

export interface Progresso {
  v: 1;
  cards: Record<string, EstadoCard>;
  dias: Record<string, Dia>;
  config: { novosPorDia: number };
}

const CHAVE = 'vade-cards:progresso';

function vazio(): Progresso {
  return { v: 1, cards: {}, dias: {}, config: { novosPorDia: 15 } };
}

export function carregar(): Progresso {
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto) return vazio();
    return validar(JSON.parse(bruto));
  } catch {
    return vazio();
  }
}

export function validar(p: unknown): Progresso {
  const o = p as Progresso;
  if (!o || o.v !== 1 || typeof o.cards !== 'object' || typeof o.dias !== 'object') {
    throw new Error('Arquivo de progresso inválido.');
  }
  return { ...vazio(), ...o, config: { ...vazio().config, ...o.config } };
}

function salvar(p: Progresso) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(p));
  } catch {
    /* armazenamento cheio ou bloqueado: segue só em memória */
  }
}

export function useProgresso() {
  const [p, setP] = useState<Progresso>(carregar);
  useEffect(() => salvar(p), [p]);

  // Atualiza se outra aba mudar o progresso.
  useEffect(() => {
    const ouvir = (e: StorageEvent) => e.key === CHAVE && setP(carregar());
    window.addEventListener('storage', ouvir);
    return () => window.removeEventListener('storage', ouvir);
  }, []);

  function responder(card: Card, nota: Nota) {
    setP((atual) => {
      const dia = hoje();
      const chave = chaveDia(dia);
      const antes = atual.cards[card.id];
      const d = atual.dias[chave] ?? { rev: 0, ok: 0, novos: 0 };
      return {
        ...atual,
        cards: { ...atual.cards, [card.id]: agendar(antes, nota, dia) },
        dias: {
          ...atual.dias,
          [chave]: {
            rev: d.rev + 1,
            ok: d.ok + (nota > 0 ? 1 : 0),
            novos: d.novos + (antes ? 0 : 1),
          },
        },
      };
    });
  }

  return { p, setP, responder };
}

// ---------- consultas ----------

export function novosRestantesHoje(p: Progresso): number {
  const feitos = p.dias[chaveDia(hoje())]?.novos ?? 0;
  return Math.max(0, p.config.novosPorDia - feitos);
}

export function pendentes(p: Progresso, filtro: Set<string> | null, dia = hoje()) {
  const lista = filtro ? CARDS.filter((c) => filtro.has(c.d)) : CARDS;
  const revisar: Card[] = [];
  const novos: Card[] = [];
  for (const c of lista) {
    const e = p.cards[c.id];
    if (!e) novos.push(c);
    else if (e.due <= dia) revisar.push(c);
  }
  revisar.sort((a, b) => p.cards[a.id].due - p.cards[b.id].due);
  return { revisar, novos };
}

function embaralhar<T>(lista: T[]): T[] {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Monta a fila de uma sessão: revisões vencidas + novos do dia (intercalados). */
export function montarSessao(p: Progresso, filtro: Set<string> | null): Card[] {
  const { revisar, novos } = pendentes(p, filtro);
  const novosHoje = embaralhar(novos).slice(0, novosRestantesHoje(p));
  const rev = embaralhar(revisar);
  if (!novosHoje.length) return rev;
  // Intercala um novo a cada ~3 revisões, para não deixar os novos todos no fim.
  const fila: Card[] = [];
  const passo = Math.max(1, Math.floor(rev.length / novosHoje.length));
  let n = 0;
  rev.forEach((c, i) => {
    fila.push(c);
    if ((i + 1) % passo === 0 && n < novosHoje.length) fila.push(novosHoje[n++]);
  });
  return [...fila, ...novosHoje.slice(n)];
}

/** Estudar adiantado: os próximos cards a vencer (ou novos, se não houver). */
export function montarAdiantado(p: Progresso, filtro: Set<string> | null, qtd = 20): Card[] {
  const lista = filtro ? CARDS.filter((c) => filtro.has(c.d)) : CARDS;
  const vistos = lista.filter((c) => p.cards[c.id]).sort((a, b) => p.cards[a.id].due - p.cards[b.id].due);
  const novos = embaralhar(lista.filter((c) => !p.cards[c.id]));
  return embaralhar([...vistos.slice(0, qtd), ...novos].slice(0, qtd));
}

export function resumoDisciplinas(p: Progresso, dia = hoje()) {
  return DISCIPLINAS.map((d) => {
    const cards = CARDS.filter((c) => c.d === d.id);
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
    return { ...d, total: cards.length, vistos, dominados, vencidos, respostas, acertos };
  });
}

export function sequencia(p: Progresso, dia = hoje()): number {
  let d = dia;
  if (!p.dias[chaveDia(d)]?.rev) d--; // ainda dá tempo de estudar hoje
  let n = 0;
  while (p.dias[chaveDia(d)]?.rev) {
    n++;
    d--;
  }
  return n;
}
