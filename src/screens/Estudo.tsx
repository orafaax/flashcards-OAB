import { useCallback, useEffect, useState } from 'react';
import type { Sessao } from '../App';
import type { Card } from '../data/cards';
import { DISC_POR_ID } from '../data/disciplinas';
import { agendar, hoje, rotuloIntervalo, type Nota } from '../lib/srs';
import type { Progresso } from '../lib/store';
import { IconeCheck, IconeFechar } from '../icones';

const BOTOES: { nota: Nota; rotulo: string; classe: string }[] = [
  { nota: 0, rotulo: 'Errei', classe: 'errei' },
  { nota: 1, rotulo: 'Difícil', classe: 'dificil' },
  { nota: 2, rotulo: 'Bom', classe: 'bom' },
  { nota: 3, rotulo: 'Fácil', classe: 'facil' },
];

interface Props {
  p: Progresso;
  sessao: Sessao;
  responder: (c: Card, n: Nota) => void;
  sair: () => void;
}

export function Estudo({ p, sessao, responder, sair }: Props) {
  const [fila, setFila] = useState<Card[]>(sessao.fila);
  const [virado, setVirado] = useState(false);
  const [feitos, setFeitos] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const [unicos] = useState(() => new Set(sessao.fila.map((c) => c.id)).size);
  const [concluidos, setConcluidos] = useState<Set<string>>(new Set());

  const atual = fila[0];

  const avaliar = useCallback(
    (nota: Nota) => {
      if (!atual || !virado) return;
      responder(atual, nota);
      setFeitos((n) => n + 1);
      if (nota > 0) setAcertos((n) => n + 1);
      setVirado(false);
      setFila((f) => {
        const resto = f.slice(1);
        if (nota === 0) {
          // Errou: volta a aparecer daqui a alguns cards nesta mesma sessão.
          const pos = Math.min(resto.length, 3);
          return [...resto.slice(0, pos), atual, ...resto.slice(pos)];
        }
        return resto;
      });
      if (nota > 0) setConcluidos((s) => new Set(s).add(atual.id));
    },
    [atual, virado, responder],
  );

  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      if (e.key === 'Escape') return sair();
      if (!virado && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setVirado(true);
      } else if (virado && ['1', '2', '3', '4'].includes(e.key)) {
        avaliar((Number(e.key) - 1) as Nota);
      }
    }
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [virado, avaliar, sair]);

  if (!atual) {
    const pct = feitos ? Math.round((acertos / feitos) * 100) : 0;
    return (
      <div className="estudo fim">
        <div className="selo"><IconeCheck /></div>
        <h1>Sessão concluída</h1>
        <p className="sub">{sessao.titulo}</p>
        {feitos > 0 ? (
          <div className="numeros">
            <div><strong>{unicos}</strong><span>cards</span></div>
            <div><strong>{feitos}</strong><span>respostas</span></div>
            <div><strong>{pct}%</strong><span>de acerto</span></div>
          </div>
        ) : (
          <p className="em-dia">Não há cards para estudar com esse filtro agora.</p>
        )}
        <button className="btn primario grande" onClick={sair}>Voltar</button>
      </div>
    );
  }

  const disc = DISC_POR_ID[atual.d];
  const estado = p.cards[atual.id];
  const dia = hoje();
  const progresso = unicos ? concluidos.size / unicos : 0;

  return (
    <div className="estudo">
      <header className="estudo-topo">
        <button className="icone" onClick={sair} aria-label="Sair da sessão"><IconeFechar /></button>
        <div className="progresso" aria-label={`${concluidos.size} de ${unicos} concluídos`}>
          <span style={{ width: `${progresso * 100}%` }} />
        </div>
        <span className="contador">{concluidos.size}/{unicos}</span>
      </header>

      <article key={feitos} className={`cartao ${virado ? 'virado' : ''}`} onClick={() => !virado && setVirado(true)}>
        <div className="cartao-meta">
          <span className="tag">{disc?.nome}</span>
          {!estado && <span className="tag novo">Novo</span>}
        </div>
        <p className="pergunta">{atual.q}</p>
        {virado && (
          <div className="resposta">
            <p>{atual.a}</p>
            {atual.ref && <p className="ref">{atual.ref}</p>}
          </div>
        )}
      </article>

      <footer className="estudo-acoes">
        {!virado ? (
          <button className="btn primario grande" onClick={() => setVirado(true)}>Mostrar resposta</button>
        ) : (
          <div className="notas">
            {BOTOES.map((b) => (
              <button key={b.nota} className={`nota ${b.classe}`} onClick={() => avaliar(b.nota)}>
                <span className="n-rot">{b.rotulo}</span>
                <span className="n-int">
                  {b.nota === 0 ? 'de novo' : rotuloIntervalo(agendar(estado, b.nota, dia).interval)}
                </span>
              </button>
            ))}
          </div>
        )}
      </footer>
    </div>
  );
}
