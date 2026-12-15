import type { ReactNode } from 'react';
import { trechos, type Trecho } from '../lib/lacunas';

interface Props {
  desc: string;
  /** índice do trecho em destaque (lacuna ou troca) */
  alvo?: number;
  /** como mostrar o alvo: escondido, trocado por outra palavra, ou revelado */
  modo?: 'normal' | 'lacuna' | 'troca' | 'revelado';
  troca?: string | null;
  preenchido?: string | null;
  className?: string;
}

/** Descrição do card: palavras-chave em negrito e " · " vira lista. */
export function TextoCard({ desc, alvo = -1, modo = 'normal', troca, preenchido, className = 'lado-desc' }: Props) {
  const partes: Trecho[] = trechos(desc);
  const itens: ReactNode[][] = [[]];
  partes.forEach((x, i) => {
    if (x.t === 'txt') {
      x.s.split(' · ').forEach((pedaco, j) => {
        if (j > 0) itens.push([]);
        if (pedaco) itens[itens.length - 1].push(<span key={`${i}-${j}`}>{pedaco}</span>);
      });
      return;
    }
    let el: ReactNode = <strong key={i} className="chave">{x.certo}</strong>;
    if (i === alvo) {
      if (modo === 'lacuna') el = <span key={i} className="lacuna">{preenchido ?? '   '}</span>;
      else if (modo === 'troca') el = <strong key={i} className="chave">{troca ?? x.certo}</strong>;
      else if (modo === 'revelado') {
        el = (
          <span key={i} className="revelado">
            {troca && <s>{troca}</s>} <strong className="chave certa">{x.certo}</strong>
          </span>
        );
      }
    }
    itens[itens.length - 1].push(el);
  });
  const cheios = itens.filter((it) => it.length);
  if (cheios.length === 1) return <p className={className}>{cheios[0]}</p>;
  return (
    <ul className={className}>
      {cheios.map((it, k) => <li key={k}>{it}</li>)}
    </ul>
  );
}
