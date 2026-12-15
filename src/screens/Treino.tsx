import { useEffect, useMemo, useRef, useState } from 'react';
import { Folha } from '../components/Folha';
import { TextoCard } from '../components/TextoCard';
import { DISC_POR_ID } from '../data/disciplinas';
import { REVISAO, type CardRevisao } from '../data/revisao';
import { montarCertoErrado, montarLacuna, type ExCertoErrado, type ExLacuna } from '../lib/lacunas';
import type { Nota } from '../lib/srs';
import { IconeCheck, IconeFechar, IconeInfo, IconeX } from '../icones';
import { DicaExemplo } from './EstudoRevisao';

export type ModoTreino = 'lacuna' | 'ce';

interface Props {
  modo: ModoTreino;
  titulo: string;
  fila: CardRevisao[];
  responder: (c: CardRevisao, n: Nota) => void;
  sair: () => void;
}

const LETRAS = 'ABCD';

export function Treino({ modo, titulo, fila, responder, sair }: Props) {
  const exercicios = useMemo(
    () =>
      fila
        .map((c) => (modo === 'lacuna' ? montarLacuna(c, REVISAO) : montarCertoErrado(c, REVISAO)))
        .filter((x): x is ExLacuna & ExCertoErrado => !!x),
    [fila, modo],
  );
  const [i, setI] = useState(0);
  const [resposta, setResposta] = useState<number | boolean | null>(null);
  const [acertos, setAcertos] = useState<boolean[]>([]);
  const [info, setInfo] = useState(false);
  const topo = useRef<HTMLDivElement>(null);
  const ex = exercicios[i];
  const respondido = resposta !== null;

  function responderEx(r: number | boolean) {
    if (respondido || !ex) return;
    const ok = modo === 'lacuna' ? r === (ex as ExLacuna).correta : r === (ex as ExCertoErrado).verdadeira;
    setResposta(r);
    setAcertos((a) => [...a, ok]);
    responder(ex.card, ok ? 2 : 0);
  }

  function proximo() {
    setResposta(null);
    setInfo(false);
    setI((n) => n + 1);
    topo.current?.scrollIntoView({ block: 'start' });
  }

  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      if (info) return;
      if (e.key === 'Escape') return sair();
      if (respondido && (e.key === 'Enter' || e.key === ' ')) return proximo();
      if (!respondido && modo === 'lacuna') {
        const n = 'abcd'.indexOf(e.key.toLowerCase());
        if (n >= 0 && n < (ex as ExLacuna).opcoes.length) responderEx(n);
      }
      if (!respondido && modo === 'ce') {
        if (e.key.toLowerCase() === 'c') responderEx(true);
        if (e.key.toLowerCase() === 'e') responderEx(false);
      }
    }
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  });

  if (!ex) {
    const ok = acertos.filter(Boolean).length;
    const erros = exercicios.filter((_, k) => acertos[k] === false);
    return (
      <div className="estudo fim">
        <div className="selo"><IconeCheck /></div>
        <h1>Treino concluído</h1>
        <p className="sub">{modo === 'lacuna' ? 'Completar lacuna' : 'Certo ou errado'} · {titulo}</p>
        {acertos.length > 0 ? (
          <>
            <div className="numeros">
              <div><strong>{acertos.length}</strong><span>itens</span></div>
              <div><strong>{ok}</strong><span>acertos</span></div>
              <div><strong>{Math.round((ok / acertos.length) * 100)}%</strong><span>de acerto</span></div>
            </div>
            {erros.length > 0 && (
              <section className="erros-treino">
                <h2>Para reforçar</h2>
                <ul>
                  {erros.map((e) => (
                    <li key={e.card.id}>
                      <strong>{e.card.termo}</strong>
                      <TextoCard desc={e.card.desc} className="mini-desc" />
                    </li>
                  ))}
                </ul>
                <p className="ajuda">Esses cards voltam antes na revisão de flash cards.</p>
              </section>
            )}
          </>
        ) : (
          <p className="em-dia">Não há cards com palavras-chave para treinar com esse filtro.</p>
        )}
        <button className="btn primario grande" onClick={sair}>Voltar</button>
      </div>
    );
  }

  const disc = DISC_POR_ID[ex.card.d];
  const acertou = acertos[i];

  return (
    <div className="estudo" ref={topo}>
      <header className="estudo-topo">
        <button className="icone" onClick={sair} aria-label="Sair do treino"><IconeFechar /></button>
        <div className="progresso"><span style={{ width: `${(i / exercicios.length) * 100}%` }} /></div>
        <span className="contador">{i + 1}/{exercicios.length}</span>
      </header>

      <article className="cartao treino" key={ex.card.id + i}>
        <div className="cartao-meta">
          <span className="tag">{disc?.nome}</span>
          <span className="tag modo">{modo === 'lacuna' ? 'Complete' : 'Certo ou errado?'}</span>
          <button className="info" onClick={() => setInfo(true)} aria-label="Ver explicação detalhada">
            <IconeInfo />
          </button>
        </div>
        <p className="lado-termo pequeno">{ex.card.termo}</p>

        {modo === 'lacuna' ? (
          <TextoCard
            desc={ex.card.desc}
            alvo={ex.alvo}
            modo={respondido ? 'revelado' : 'lacuna'}
            troca={respondido && !acertou ? (ex as ExLacuna).opcoes[resposta as number] : null}
          />
        ) : (
          <TextoCard
            desc={ex.card.desc}
            alvo={ex.alvo}
            modo={respondido && !(ex as ExCertoErrado).verdadeira ? 'revelado' : 'troca'}
            troca={(ex as ExCertoErrado).troca}
          />
        )}

        {modo === 'lacuna' && (
          <ol className="alternativas opcoes-lacuna" role="radiogroup" aria-label="Opções">
            {(ex as ExLacuna).opcoes.map((o, k) => {
              let estado = '';
              if (respondido) {
                if (k === (ex as ExLacuna).correta) estado = 'certa';
                else if (k === resposta) estado = 'errada';
                else estado = 'apagada';
              }
              return (
                <li key={o}>
                  <button className={`alt ${estado}`} onClick={() => responderEx(k)} disabled={respondido} role="radio" aria-checked={resposta === k}>
                    <span className="letra">{LETRAS[k]}</span>
                    <span className="alt-texto">{o}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        )}

        {respondido && (
          <div className={`feedback ${acertou ? 'certo' : 'errado'}`} role="status">
            <p className="veredito">
              {acertou ? <IconeCheck tamanho={20} /> : <IconeX tamanho={20} />}
              {modo === 'ce'
                ? `${acertou ? 'Isso!' : 'Não.'} A afirmação está ${(ex as ExCertoErrado).verdadeira ? 'certa' : 'errada'}.`
                : acertou ? 'Certo!' : `A resposta é “${(ex as ExLacuna).opcoes[(ex as ExLacuna).correta]}”.`}
            </p>
            {modo === 'ce' && !(ex as ExCertoErrado).verdadeira && (
              <p>
                Trocamos <s>{(ex as ExCertoErrado).troca}</s> por{' '}
                <strong>{(ex.partes[ex.alvo] as { certo: string }).certo}</strong>.
              </p>
            )}
            <DicaExemplo card={ex.card} />
          </div>
        )}
      </article>

      <footer className="estudo-acoes">
        {respondido ? (
          <button className="btn primario grande" onClick={proximo}>
            {i + 1 < exercicios.length ? 'Próximo' : 'Ver resultado'}
          </button>
        ) : modo === 'ce' ? (
          <div className="certo-errado">
            <button className="btn ce-certo grande" onClick={() => responderEx(true)}><IconeCheck tamanho={20} /> Certo</button>
            <button className="btn ce-errado grande" onClick={() => responderEx(false)}><IconeX tamanho={20} /> Errado</button>
          </div>
        ) : (
          <p className="dica-rodape">Escolha a palavra que completa o card</p>
        )}
      </footer>

      <Folha titulo={ex.card.termo} aberta={info} fechar={() => setInfo(false)}>
        <p className="explicacao">{ex.card.exp}</p>
        {ex.card.ex && <p className="exemplo"><span>Na prática</span>{ex.card.ex}</p>}
        <p className="ref">{ex.card.ref}</p>
      </Folha>
    </div>
  );
}
