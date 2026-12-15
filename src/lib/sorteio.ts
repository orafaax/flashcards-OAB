import { DISC_POR_ID } from '../data/disciplinas';

export function embaralhar<T>(lista: T[]): T[] {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function peso(d: string): number {
  return DISC_POR_ID[d]?.peso ?? 1;
}

/**
 * Sorteia até `qtd` itens respeitando o peso de cada disciplina no edital:
 * a cada passo escolhe uma disciplina com probabilidade proporcional ao número de
 * questões dela na prova e tira o próximo item dessa disciplina. Assim Ética (8)
 * aparece cerca de 4 vezes mais que uma disciplina com 2 questões.
 * `prioridade` ordena os itens dentro de cada disciplina (maior primeiro).
 */
export function sortearPonderado<T extends { d: string }>(
  itens: T[],
  qtd: number,
  prioridade: (t: T) => number = () => 0,
): T[] {
  const grupos = new Map<string, T[]>();
  for (const it of embaralhar(itens)) {
    const g = grupos.get(it.d) ?? [];
    g.push(it);
    grupos.set(it.d, g);
  }
  for (const g of grupos.values()) g.sort((a, b) => prioridade(b) - prioridade(a));

  const saida: T[] = [];
  while (saida.length < qtd && grupos.size) {
    let total = 0;
    for (const d of grupos.keys()) total += peso(d);
    let r = Math.random() * total;
    let escolhida = '';
    for (const d of grupos.keys()) {
      r -= peso(d);
      escolhida = d;
      if (r <= 0) break;
    }
    const g = grupos.get(escolhida)!;
    saida.push(g.shift()!);
    if (!g.length) grupos.delete(escolhida);
  }
  return saida;
}

/** Embaralha dando mais chance de vir antes ao que tem mais peso no edital. */
export function ordenarPorPeso<T extends { d: string }>(itens: T[]): T[] {
  return itens
    .map((it) => ({ it, chave: -Math.log(1 - Math.random()) / peso(it.d) }))
    .sort((a, b) => a.chave - b.chave)
    .map((x) => x.it);
}
