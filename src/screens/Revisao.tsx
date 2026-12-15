import { useMemo, type Dispatch, type SetStateAction } from 'react';
import type { Sessao } from '../App';
import { Filtro, useFiltro } from '../components/Filtro';
import { REVISAO } from '../data/revisao';
import {
  montarAdiantado, montarSessaoRevisao, montarTreino, novosRestantesHoje, pendentes, resumoDisciplinas, sequencia,
  type Progresso, type Sentido,
} from '../lib/store';
import { IconeChama } from '../icones';

interface Props {
  p: Progresso;
  setP: Dispatch<SetStateAction<Progresso>>;
  iniciar: (s: Sessao) => void;
}

export function Revisao({ p, setP, iniciar }: Props) {
  const { filtro, setFiltro, conjunto, nome } = useFiltro('vade-cards:filtro-revisao');
  const { revisar, novos } = pendentes(p, conjunto);
  const novosHoje = Math.min(novos.length, novosRestantesHoje(p));
  const total = revisar.length + novosHoje;
  const resumo = useMemo(() => resumoDisciplinas(p), [p]);
  const seq = sequencia(p);
  const sentido = p.config.sentido;

  function setSentido(s: Sentido) {
    setP((a) => ({ ...a, config: { ...a.config, sentido: s } }));
  }

  function estudarDisciplina(id: string, nomeD: string) {
    const s = new Set([id]);
    const fila = montarSessaoRevisao(p, s);
    iniciar({ tipo: 'revisao', titulo: nomeD, fila: fila.length ? fila : montarAdiantado(p, s) });
  }

  return (
    <>
      <header className="topo">
        <div>
          <p className="sobretitulo">Vade Cards · OAB 1ª fase</p>
          <h1 className="marca">Revisão</h1>
        </div>
        <div className={`sequencia ${seq ? 'acesa' : ''}`} title="Dias seguidos estudando">
          <IconeChama /> {seq} {seq === 1 ? 'dia' : 'dias'}
        </div>
      </header>

      <section className="painel">
        <p className="rotulo-painel">Hoje · {nome}</p>
        <div className="numeros">
          <div><strong>{revisar.length}</strong><span>para revisar</span></div>
          <div><strong>{novosHoje}</strong><span>novos</span></div>
          <div><strong>{REVISAO.length}</strong><span>no total</span></div>
        </div>
        {total > 0 ? (
          <button className="btn primario grande" onClick={() => iniciar({ tipo: 'revisao', titulo: nome, fila: montarSessaoRevisao(p, conjunto) })}>
            Revisar · {total} {total === 1 ? 'card' : 'cards'}
          </button>
        ) : (
          <>
            <p className="em-dia">Tudo em dia por hoje. Volte amanhã para as próximas revisões.</p>
            <button className="btn claro grande" onClick={() => iniciar({ tipo: 'revisao', titulo: nome, fila: montarAdiantado(p, conjunto) })}>
              Estudar adiantado
            </button>
          </>
        )}
      </section>

      <section>
        <h2>Outros jeitos de treinar</h2>
        <div className="modos">
          <button className="modo" onClick={() => iniciar({ tipo: 'treino', modo: 'lacuna', titulo: nome, fila: montarTreino(p, conjunto) })}>
            <span className="modo-icone" aria-hidden>__</span>
            <span><strong>Completar lacuna</strong><small>Esconde a palavra-chave e você escolhe a certa</small></span>
          </button>
          <button className="modo" onClick={() => iniciar({ tipo: 'treino', modo: 'ce', titulo: nome, fila: montarTreino(p, conjunto) })}>
            <span className="modo-icone" aria-hidden>C/E</span>
            <span><strong>Certo ou errado</strong><small>Às vezes trocamos um detalhe: ache a pegadinha</small></span>
          </button>
        </div>
        <p className="ajuda">15 itens por rodada, com o mesmo filtro de disciplinas. O resultado também conta para a revisão espaçada.</p>
      </section>

      <section>
        <h2>Frente do card</h2>
        <div className="segmento" role="radiogroup" aria-label="O que aparece na frente do card">
          <button role="radio" aria-checked={sentido === 'desc'} className={sentido === 'desc' ? 'on' : ''} onClick={() => setSentido('desc')}>
            Descrição → item
          </button>
          <button role="radio" aria-checked={sentido === 'termo'} className={sentido === 'termo' ? 'on' : ''} onClick={() => setSentido('termo')}>
            Item → descrição
          </button>
        </div>
        <p className="ajuda">
          {sentido === 'desc'
            ? 'Você lê as palavras-chave e tenta lembrar o instituto, a regra ou o prazo.'
            : 'Você lê o nome do instituto e tenta lembrar as palavras-chave.'}{' '}
          Dá para trocar também durante o estudo.
        </p>
      </section>

      <Filtro filtro={filtro} setFiltro={setFiltro} />

      <section>
        <h2>Por disciplina</h2>
        <ul className="lista-disc">
          {resumo.map((d) => (
            <li key={d.id}>
              <button onClick={() => estudarDisciplina(d.id, d.nome)}>
                <div className="linha">
                  <span className="nome">{d.nome}</span>
                  {d.vencidos > 0 && <span className="badge" aria-label={`${d.vencidos} para revisar`}>{d.vencidos}</span>}
                </div>
                <div className="barra" aria-hidden>
                  <span className="dominado" style={{ width: `${(d.dominados / d.total) * 100}%` }} />
                  <span className="visto" style={{ width: `${((d.vistos - d.dominados) / d.total) * 100}%` }} />
                </div>
                <span className="detalhe">
                  {d.vistos}/{d.total} vistos · {d.dominados} dominados · {d.peso} questões na prova
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
