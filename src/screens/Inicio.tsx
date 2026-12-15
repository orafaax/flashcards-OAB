import { useEffect, useMemo, useState } from 'react';
import type { Sessao } from '../App';
import { DISCIPLINAS } from '../data/disciplinas';
import {
  montarAdiantado, montarSessao, novosRestantesHoje, pendentes, resumoDisciplinas, sequencia,
  type Progresso,
} from '../lib/store';
import { IconeChama } from '../icones';

const CHAVE_FILTRO = 'vade-cards:filtro';

function lerFiltro(): string[] {
  try {
    const f = JSON.parse(localStorage.getItem(CHAVE_FILTRO) ?? '[]');
    return Array.isArray(f) ? f.filter((id) => DISCIPLINAS.some((d) => d.id === id)) : [];
  } catch {
    return [];
  }
}

export function Inicio({ p, iniciar }: { p: Progresso; iniciar: (s: Sessao) => void }) {
  const [filtro, setFiltro] = useState<string[]>(lerFiltro);
  useEffect(() => localStorage.setItem(CHAVE_FILTRO, JSON.stringify(filtro)), [filtro]);

  const conjunto = filtro.length ? new Set(filtro) : null;
  const { revisar, novos } = pendentes(p, conjunto);
  const novosHoje = Math.min(novos.length, novosRestantesHoje(p));
  const total = revisar.length + novosHoje;
  const resumo = useMemo(() => resumoDisciplinas(p), [p]);
  const seq = sequencia(p);

  const nomeFiltro = filtro.length === 0
    ? 'Todas as disciplinas'
    : filtro.length === 1 ? DISCIPLINAS.find((d) => d.id === filtro[0])!.nome : `${filtro.length} disciplinas`;

  function alternar(id: string) {
    setFiltro((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }

  function estudarDisciplina(id: string, nome: string) {
    const s = new Set([id]);
    const fila = montarSessao(p, s);
    iniciar({ titulo: nome, fila: fila.length ? fila : montarAdiantado(p, s) });
  }

  return (
    <>
      <header className="topo">
        <div>
          <h1 className="marca">Vade Cards</h1>
          <p className="sub">Revisão OAB · 1ª fase</p>
        </div>
        <div className={`sequencia ${seq ? 'acesa' : ''}`} title="Dias seguidos estudando">
          <IconeChama /> {seq} {seq === 1 ? 'dia' : 'dias'}
        </div>
      </header>

      <section className="hoje">
        <p className="rotulo">Hoje · {nomeFiltro}</p>
        <div className="numeros">
          <div><strong>{revisar.length}</strong><span>para revisar</span></div>
          <div><strong>{novosHoje}</strong><span>novos</span></div>
        </div>
        {total > 0 ? (
          <button className="btn primario grande" onClick={() => iniciar({ titulo: nomeFiltro, fila: montarSessao(p, conjunto) })}>
            Começar · {total} {total === 1 ? 'card' : 'cards'}
          </button>
        ) : (
          <>
            <p className="em-dia">Tudo em dia por hoje. Volte amanhã para as próximas revisões.</p>
            <button className="btn secundario grande" onClick={() => iniciar({ titulo: nomeFiltro, fila: montarAdiantado(p, conjunto) })}>
              Estudar adiantado
            </button>
          </>
        )}
      </section>

      <section>
        <div className="titulo-secao">
          <h2>Filtrar disciplinas</h2>
          {filtro.length > 0 && <button className="link" onClick={() => setFiltro([])}>Limpar</button>}
        </div>
        <div className="chips">
          <button className={`chip ${filtro.length === 0 ? 'on' : ''}`} onClick={() => setFiltro([])}>Todas</button>
          {DISCIPLINAS.map((d) => (
            <button key={d.id} className={`chip ${filtro.includes(d.id) ? 'on' : ''}`} onClick={() => alternar(d.id)}>
              {d.curto}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2>Disciplinas</h2>
        <ul className="lista-disc">
          {resumo.map((d) => (
            <li key={d.id}>
              <button onClick={() => estudarDisciplina(d.id, d.nome)}>
                <div className="linha">
                  <span className="nome">{d.nome}</span>
                  {d.vencidos > 0 && <span className="badge">{d.vencidos}</span>}
                </div>
                <div className="barra" aria-hidden>
                  <span className="dominado" style={{ width: `${(d.dominados / d.total) * 100}%` }} />
                  <span className="visto" style={{ width: `${((d.vistos - d.dominados) / d.total) * 100}%` }} />
                </div>
                <span className="detalhe">
                  {d.vistos}/{d.total} vistos · {d.dominados} dominados
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
