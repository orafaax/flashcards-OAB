import { useEffect, useRef, useState } from 'react';
import { DISC_POR_ID, DISCIPLINAS } from '../data/disciplinas';
import { EXAMES, type Questao } from '../data/questoes';
import { ordemAlternativas, type ResultadoSessao } from '../lib/store';
import { IconeCheck, IconeFechar, IconeX } from '../icones';

const LETRAS = ['A', 'B', 'C', 'D'];

interface Resposta {
  q: Questao;
  /** índice original da alternativa marcada */
  marcada: number;
  acertou: boolean;
  /** ordem em que as alternativas foram mostradas */
  ordem: number[];
}

interface Props {
  titulo: string;
  fila: Questao[];
  responder: (q: Questao, acertou: boolean) => void;
  registrar: (r: ResultadoSessao) => void;
  refazer: (fila: Questao[]) => void;
  sair: () => void;
}

export function SessaoQuestoes({ titulo, fila, responder, registrar, refazer, sair }: Props) {
  // Questões oficiais mantêm a ordem da prova (a letra bate com o gabarito da FGV).
  const [ordens] = useState(() => fila.map((q) => (q.exame ? [0, 1, 2, 3] : ordemAlternativas())));
  const [i, setI] = useState(0);
  const [escolha, setEscolha] = useState<number | null>(null); // posição na tela
  const [confirmada, setConfirmada] = useState(false);
  const [respostas, setRespostas] = useState<Resposta[]>([]);
  const registrou = useRef(false);
  const topo = useRef<HTMLDivElement>(null);

  const terminou = i >= fila.length;
  const q = fila[i];
  const ordem = ordens[i];

  useEffect(() => {
    if (terminou && respostas.length && !registrou.current) {
      registrou.current = true;
      registrar({ em: Date.now(), filtro: titulo, total: respostas.length, acertos: respostas.filter((r) => r.acertou).length });
    }
  }, [terminou, respostas, registrar, titulo]);

  function confirmar() {
    if (escolha === null || confirmada) return;
    const marcada = ordem[escolha];
    const acertou = marcada === q.correta;
    responder(q, acertou);
    setRespostas((r) => [...r, { q, marcada, acertou, ordem }]);
    setConfirmada(true);
  }

  function proxima() {
    setI((n) => n + 1);
    setEscolha(null);
    setConfirmada(false);
    topo.current?.scrollIntoView({ block: 'start' });
  }

  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      if (terminou) return;
      if (e.key === 'Escape') return sair();
      const n = 'abcd'.indexOf(e.key.toLowerCase());
      if (!confirmada && n >= 0) setEscolha(n);
      else if (e.key === 'Enter') confirmada ? proxima() : confirmar();
    }
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  });

  if (terminou) {
    return <Relatorio titulo={titulo} respostas={respostas} refazer={refazer} sair={sair} />;
  }

  const disc = DISC_POR_ID[q.d];
  const acertou = confirmada && ordem[escolha!] === q.correta;

  return (
    <div className="estudo" ref={topo}>
      <header className="estudo-topo">
        <button className="icone" onClick={sair} aria-label="Sair das questões"><IconeFechar /></button>
        <div className="progresso"><span style={{ width: `${(i / fila.length) * 100}%` }} /></div>
        <span className="contador">{i + 1}/{fila.length}</span>
      </header>

      <article className="questao" key={q.id + i}>
        <div className="cartao-meta">
          <span className="tag">{disc?.nome}</span>
          {q.exame ? (
            <span className="tag oficial">FGV · {q.exame}º Exame ({EXAMES[q.exame]}) · nº {q.numero}</span>
          ) : (
            <span className="tag">Autoral</span>
          )}
        </div>
        <p className="enunciado">{q.enunciado}</p>

        <ol className="alternativas" role="radiogroup" aria-label="Alternativas">
          {ordem.map((orig, pos) => {
            const marcada = escolha === pos;
            let estado = '';
            if (confirmada) {
              if (orig === q.correta) estado = 'certa';
              else if (marcada) estado = 'errada';
              else estado = 'apagada';
            } else if (marcada) estado = 'marcada';
            return (
              <li key={orig}>
                <button
                  role="radio"
                  aria-checked={marcada}
                  className={`alt ${estado}`}
                  onClick={() => !confirmada && setEscolha(pos)}
                  disabled={confirmada}
                >
                  <span className="letra">{LETRAS[pos]}</span>
                  <span className="alt-texto">{q.alternativas[orig]}</span>
                  {confirmada && orig === q.correta && <span className="marca-res"><IconeCheck tamanho={20} /></span>}
                  {confirmada && marcada && orig !== q.correta && <span className="marca-res"><IconeX /></span>}
                </button>
              </li>
            );
          })}
        </ol>

        {confirmada && (
          <div className={`feedback ${acertou ? 'certo' : 'errado'}`} role="status">
            <p className="veredito">
              {acertou ? <IconeCheck tamanho={20} /> : <IconeX tamanho={20} />}
              {acertou ? 'Certo!' : `Errado. A resposta é a letra ${LETRAS[ordem.indexOf(q.correta)]}.`}
            </p>
            {q.explicacao ? (
              <>
                <p>{q.explicacao}</p>
                <p className="ref">{q.ref}</p>
              </>
            ) : (
              <p className="ref">Gabarito definitivo da FGV · {q.exame}º Exame, questão {q.numero}.</p>
            )}
          </div>
        )}
      </article>

      <footer className="estudo-acoes">
        {!confirmada ? (
          <button className="btn primario grande" onClick={confirmar} disabled={escolha === null}>
            {escolha === null ? 'Escolha uma alternativa' : `Confirmar letra ${LETRAS[escolha]}`}
          </button>
        ) : (
          <button className="btn primario grande" onClick={proxima}>
            {i + 1 < fila.length ? 'Próxima questão' : 'Ver relatório'}
          </button>
        )}
      </footer>
    </div>
  );
}

function Relatorio({ titulo, respostas, refazer, sair }: {
  titulo: string;
  respostas: Resposta[];
  refazer: (fila: Questao[]) => void;
  sair: () => void;
}) {
  const [aberta, setAberta] = useState<number | null>(null);
  const total = respostas.length;
  const acertos = respostas.filter((r) => r.acertou).length;
  const pct = total ? Math.round((acertos / total) * 100) : 0;
  const erradas = respostas.filter((r) => !r.acertou).map((r) => r.q);

  const porDisc = DISCIPLINAS.map((d) => {
    const rs = respostas.filter((r) => r.q.d === d.id);
    return { ...d, total: rs.length, ok: rs.filter((r) => r.acertou).length };
  }).filter((d) => d.total > 0);

  if (!total) {
    return (
      <div className="estudo fim">
        <h1>Nenhuma questão respondida</h1>
        <button className="btn primario grande" onClick={sair}>Voltar</button>
      </div>
    );
  }

  return (
    <div className="relatorio">
      <header className="estudo-topo">
        <button className="icone" onClick={sair} aria-label="Fechar relatório"><IconeFechar /></button>
        <h1 className="rel-titulo">Relatório</h1>
      </header>

      <section className={`placar ${pct >= 50 ? 'bom' : 'ruim'}`}>
        <div className="anel" style={{ ['--pct' as string]: `${pct}%` }}>
          <span>{pct}%</span>
        </div>
        <div>
          <p className="placar-num">{acertos} de {total} certas</p>
          <p className="placar-sub">{titulo}</p>
          <p className="placar-sub">
            {pct >= 50 ? 'Acima' : 'Abaixo'} da nota de aprovação da prova (50%, ou 40 de 80).
          </p>
        </div>
      </section>

      <section>
        <h2>Por disciplina</h2>
        <ul className="tabela-disc">
          {porDisc.map((d) => (
            <li key={d.id}>
              <span className="nome">{d.curto}</span>
              <span className="barra" aria-hidden>
                <span className="ok" style={{ width: `${(d.ok / d.total) * 100}%` }} />
                <span className="erro" style={{ width: `${((d.total - d.ok) / d.total) * 100}%` }} />
              </span>
              <span className="pct">{d.ok}/{d.total}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Questão por questão</h2>
        <ul className="lista-res">
          {respostas.map((r, n) => (
            <li key={n} className={r.acertou ? 'certa' : 'errada'}>
              <button onClick={() => setAberta(aberta === n ? null : n)} aria-expanded={aberta === n}>
                <span className="res-icone">{r.acertou ? <IconeCheck tamanho={18} /> : <IconeX />}</span>
                <span className="res-texto">
                  <strong>{n + 1}. {DISC_POR_ID[r.q.d]?.curto}</strong>
                  <span>{r.q.enunciado}</span>
                </span>
              </button>
              {aberta === n && (
                <div className="res-detalhe">
                  <p><strong>Sua resposta ({LETRAS[r.ordem.indexOf(r.marcada)]}):</strong> {r.q.alternativas[r.marcada]}</p>
                  {!r.acertou && (
                    <p><strong>Correta ({LETRAS[r.ordem.indexOf(r.q.correta)]}):</strong> {r.q.alternativas[r.q.correta]}</p>
                  )}
                  {r.q.explicacao && <p>{r.q.explicacao}</p>}
                  <p className="ref">{r.q.ref ?? `Gabarito oficial · ${r.q.exame}º Exame, questão ${r.q.numero}`}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <div className="rel-acoes">
        {erradas.length > 0 && (
          <button className="btn primario grande" onClick={() => refazer(erradas)}>
            Refazer as {erradas.length} erradas
          </button>
        )}
        <button className="btn secundario grande" onClick={sair}>Voltar</button>
      </div>
    </div>
  );
}
