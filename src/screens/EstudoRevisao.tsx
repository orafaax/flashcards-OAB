import { useCallback, useEffect, useState } from 'react';
import { Folha } from '../components/Folha';
import { TextoCard } from '../components/TextoCard';
import { DISC_POR_ID } from '../data/disciplinas';
import type { CardRevisao } from '../data/revisao';
import { agendar, hoje, rotuloIntervalo, type Nota } from '../lib/srs';
import type { Progresso, Sentido } from '../lib/store';
import { IconeCheck, IconeFechar, IconeInfo, IconeInverter } from '../icones';

const BOTOES: { nota: Nota; rotulo: string; classe: string }[] = [
  { nota: 0, rotulo: 'Errei', classe: 'errei' },
  { nota: 1, rotulo: 'Difícil', classe: 'dificil' },
  { nota: 2, rotulo: 'Bom', classe: 'bom' },
  { nota: 3, rotulo: 'Fácil', classe: 'facil' },
];

interface Props {
  p: Progresso;
  titulo: string;
  filaInicial: CardRevisao[];
  responder: (c: CardRevisao, n: Nota) => void;
  setSentido: (s: Sentido) => void;
  sair: () => void;
}

function Descricao({ texto }: { texto: string }) {
  return <TextoCard desc={texto} />;
}

export function DicaExemplo({ card }: { card: CardRevisao }) {
  if (!card.dica && !card.ex) return null;
  return (
    <div className="dica-ex">
      {card.dica && <p className="dica"><span>Para lembrar</span>{card.dica}</p>}
      {card.ex && <p className="exemplo"><span>Na prática</span>{card.ex}</p>}
    </div>
  );
}

export function EstudoRevisao({ p, titulo, filaInicial, responder, setSentido, sair }: Props) {
  const [fila, setFila] = useState(filaInicial);
  const [virado, setVirado] = useState(false);
  const [info, setInfo] = useState(false);
  const [feitos, setFeitos] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const [unicos] = useState(() => new Set(filaInicial.map((c) => c.id)).size);
  const [concluidos, setConcluidos] = useState<Set<string>>(new Set());
  const sentido = p.config.sentido;
  const atual = fila[0];

  const avaliar = useCallback(
    (nota: Nota) => {
      if (!atual || !virado) return;
      responder(atual, nota);
      setFeitos((n) => n + 1);
      if (nota > 0) {
        setAcertos((n) => n + 1);
        setConcluidos((s) => new Set(s).add(atual.id));
      }
      setVirado(false);
      setInfo(false);
      setFila((f) => {
        const resto = f.slice(1);
        if (nota !== 0) return resto;
        // Errou: volta daqui a alguns cards, nesta mesma sessão.
        const pos = Math.min(resto.length, 3);
        return [...resto.slice(0, pos), atual, ...resto.slice(pos)];
      });
    },
    [atual, virado, responder],
  );

  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      if (info) return;
      if (e.key === 'Escape') return sair();
      if (e.key === 'i') return setInfo(true);
      if (!virado && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setVirado(true);
      } else if (virado && ['1', '2', '3', '4'].includes(e.key)) {
        avaliar((Number(e.key) - 1) as Nota);
      }
    }
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [virado, info, avaliar, sair]);

  if (!atual) {
    const pct = feitos ? Math.round((acertos / feitos) * 100) : 0;
    return (
      <div className="estudo fim">
        <div className="selo"><IconeCheck /></div>
        <h1>Revisão concluída</h1>
        <p className="sub">{titulo}</p>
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
  const frenteDesc = sentido === 'desc';

  return (
    <div className="estudo">
      <header className="estudo-topo">
        <button className="icone" onClick={sair} aria-label="Sair da revisão"><IconeFechar /></button>
        <div className="progresso" aria-label={`${concluidos.size} de ${unicos} concluídos`}>
          <span style={{ width: `${(concluidos.size / unicos) * 100}%` }} />
        </div>
        <span className="contador">{concluidos.size}/{unicos}</span>
        <button
          className="inverter"
          onClick={() => setSentido(frenteDesc ? 'termo' : 'desc')}
          aria-label={frenteDesc ? 'Mostrar o item na frente' : 'Mostrar a descrição na frente'}
          title="Inverter frente e verso"
        >
          <IconeInverter />
        </button>
      </header>

      <article key={`${atual.id}-${feitos}`} className={`cartao ${virado ? 'virado' : ''}`} onClick={() => !virado && setVirado(true)}>
        <div className="cartao-meta">
          <span className="tag">{disc?.nome}</span>
          {!estado && <span className="tag novo">Novo</span>}
          <button
            className="info"
            onClick={(e) => { e.stopPropagation(); setInfo(true); }}
            aria-label="Ver explicação detalhada"
          >
            <IconeInfo />
          </button>
        </div>

        <p className="lado-rotulo">{frenteDesc ? 'Qual é o item?' : 'O que você lembra?'}</p>
        {frenteDesc ? <Descricao texto={atual.desc} /> : <p className="lado-termo">{atual.termo}</p>}

        {virado && (
          <div className="verso">
            {frenteDesc ? <p className="lado-termo">{atual.termo}</p> : <Descricao texto={atual.desc} />}
            <DicaExemplo card={atual} />
            <p className="ref">{atual.ref}</p>
          </div>
        )}
        {!virado && <p className="toque">Toque para virar</p>}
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

      <Folha titulo={atual.termo} aberta={info} fechar={() => setInfo(false)}>
        <p className="explicacao">{atual.exp}</p>
        {atual.ex && <p className="exemplo"><span>Na prática</span>{atual.ex}</p>}
        <p className="ref">{atual.ref}</p>
      </Folha>
    </div>
  );
}
