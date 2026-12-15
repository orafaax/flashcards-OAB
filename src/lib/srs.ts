// Repetição espaçada (variação simplificada do SM-2, o mesmo princípio do Anki).
// Os dias são números inteiros (dias desde 1970 no fuso local), para facilitar contas.

export type Nota = 0 | 1 | 2 | 3; // 0 Errei · 1 Difícil · 2 Bom · 3 Fácil

export interface EstadoCard {
  /** dia em que o card volta para revisão */
  due: number;
  /** intervalo atual em dias (0 = em aprendizado) */
  interval: number;
  /** fator de facilidade */
  ease: number;
  /** acertos seguidos */
  reps: number;
  /** vezes que errou depois de já ter acertado */
  lapses: number;
  /** total de respostas */
  seen: number;
  /** total de respostas que não foram "Errei" */
  correct: number;
}

export const DOMINADO_DIAS = 21;
const EASE_INICIAL = 2.5;
const EASE_MIN = 1.3;
const INTERVALO_MAX = 365;

export function hoje(agora = new Date()): number {
  return Math.floor(Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate()) / 864e5);
}

export function chaveDia(dia: number): string {
  return new Date(dia * 864e5).toISOString().slice(0, 10);
}

export function agendar(atual: EstadoCard | undefined, nota: Nota, dia: number): EstadoCard {
  const c: EstadoCard = atual ?? {
    due: dia, interval: 0, ease: EASE_INICIAL, reps: 0, lapses: 0, seen: 0, correct: 0,
  };
  let { interval, ease, reps, lapses } = c;
  const base = Math.max(interval, 1);

  if (nota === 0) {
    if (reps > 0) lapses++;
    reps = 0;
    interval = 0;
    ease = Math.max(EASE_MIN, ease - 0.2);
  } else {
    if (nota === 1) {
      interval = reps === 0 ? 1 : Math.max(interval + 1, Math.round(base * 1.2));
      ease = Math.max(EASE_MIN, ease - 0.15);
    } else if (nota === 2) {
      interval = reps === 0 ? 2 : Math.max(interval + 1, Math.round(base * ease));
    } else {
      interval = reps === 0 ? 4 : Math.max(interval + 2, Math.round(base * ease * 1.3));
      ease += 0.15;
    }
    reps++;
    interval = Math.min(interval, INTERVALO_MAX);
  }

  return {
    ...c, interval, ease, reps, lapses,
    due: dia + interval,
    seen: c.seen + 1,
    correct: c.correct + (nota > 0 ? 1 : 0),
  };
}

export function rotuloIntervalo(dias: number): string {
  if (dias <= 0) return 'agora';
  if (dias === 1) return '1 dia';
  if (dias < 30) return `${dias} dias`;
  const meses = Math.round(dias / 30);
  return meses === 1 ? '1 mês' : `${meses} meses`;
}
