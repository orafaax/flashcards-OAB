import { useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { QUESTOES } from '../data/questoes';
import { REVISAO } from '../data/revisao';
import { chaveDia, hoje } from '../lib/srs';
import { resumoDisciplinas, sequencia, validar, type Progresso as TProgresso } from '../lib/store';

const OPCOES_NOVOS = [5, 10, 15, 20, 30];
const DIAS_GRAFICO = 14;
const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

interface Props {
  p: TProgresso;
  setP: Dispatch<SetStateAction<TProgresso>>;
}

export function Progresso({ p, setP }: Props) {
  const resumo = useMemo(() => resumoDisciplinas(p), [p]);
  const arquivo = useRef<HTMLInputElement>(null);
  const [aviso, setAviso] = useState('');
  const [pendente, setPendente] = useState<TProgresso | null>(null);
  const [confirmarApagar, setConfirmarApagar] = useState(false);

  const soma = (f: (d: (typeof resumo)[number]) => number) => resumo.reduce((s, d) => s + f(d), 0);
  const revResp = soma((d) => d.respostas);
  const revOk = soma((d) => d.acertos);
  const dominados = soma((d) => d.dominados);
  const qResp = soma((d) => d.qResp);
  const qOk = soma((d) => d.qOk);
  const qFeitas = soma((d) => d.qFeitas);

  const d0 = hoje();
  const dias = Array.from({ length: DIAS_GRAFICO }, (_, i) => {
    const dia = d0 - (DIAS_GRAFICO - 1 - i);
    const r = p.dias[chaveDia(dia)];
    return { dia, rev: r?.rev ?? 0, q: r?.q ?? 0 };
  });
  const maximo = Math.max(1, ...dias.map((d) => d.rev + d.q));

  function exportar() {
    const blob = new Blob([JSON.stringify(p)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `vade-cards-progresso-${chaveDia(d0)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function importar(f: File | undefined) {
    if (!f) return;
    try {
      const dados = validar(JSON.parse(await f.text()));
      setPendente(dados);
      setAviso('');
    } catch {
      setAviso('Não consegui ler esse arquivo. Use um arquivo exportado pelo Vade Cards.');
    } finally {
      if (arquivo.current) arquivo.current.value = '';
    }
  }

  function zerar() {
    setP((a) => ({ v: 2, cards: {}, questoes: {}, sessoes: [], dias: {}, config: a.config }));
    setConfirmarApagar(false);
    setAviso('Progresso apagado.');
  }

  const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : '—');

  return (
    <>
      <header className="topo">
        <div>
          <p className="sobretitulo">Vade Cards · OAB 1ª fase</p>
          <h1 className="marca">Progresso</h1>
        </div>
      </header>

      <section className="blocos">
        <div className="bloco"><strong>{sequencia(p)}</strong><span>dias seguidos</span></div>
        <div className="bloco"><strong>{dominados}<small>/{REVISAO.length}</small></strong><span>cards dominados</span></div>
        <div className="bloco"><strong>{pct(revOk, revResp)}</strong><span>acerto na revisão</span></div>
        <div className="bloco"><strong>{pct(qOk, qResp)}</strong><span>acerto nas questões ({qFeitas}/{QUESTOES.length})</span></div>
      </section>

      <section>
        <h2>Últimos {DIAS_GRAFICO} dias</h2>
        <div className="grafico" role="img" aria-label="Cards e questões respondidos por dia nos últimos 14 dias">
          {dias.map((d) => (
            <div key={d.dia} className="coluna" title={`${chaveDia(d.dia)}: ${d.rev} cards, ${d.q} questões`}>
              <span className="valor">{d.rev + d.q || ''}</span>
              <div className="pilha" style={{ height: `${((d.rev + d.q) / maximo) * 100}%` }}>
                <span className="q" style={{ flex: d.q }} />
                <span className="rev" style={{ flex: d.rev }} />
              </div>
              <span className="dia-rot">{SEMANA[new Date(d.dia * 864e5).getUTCDay()]}</span>
            </div>
          ))}
        </div>
        <p className="legenda"><span><i className="rev" /> cards de revisão</span><span><i className="q" /> questões</span></p>
      </section>

      <section>
        <h2>Por disciplina</h2>
        <div className="tabela-cab"><span>Disciplina</span><span>Revisão</span><span>Questões</span></div>
        <ul className="tabela-disc tres">
          {resumo.map((d) => (
            <li key={d.id}>
              <span className="nome">{d.curto} <small>{d.peso}</small></span>
              <span className="barra" aria-label={`${d.dominados} dominados, ${d.vistos} vistos de ${d.total}`}>
                <span className="dominado" style={{ width: `${(d.dominados / d.total) * 100}%` }} />
                <span className="visto" style={{ width: `${((d.vistos - d.dominados) / d.total) * 100}%` }} />
              </span>
              <span className="pct">{pct(d.qOk, d.qResp)}</span>
            </li>
          ))}
        </ul>
        <p className="legenda">
          <span><i className="dominado" /> dominado (revisão a 21+ dias)</span>
          <span><i className="visto" /> em estudo</span>
          <span>número = questões na prova</span>
        </p>
      </section>

      <section>
        <h2>Ajustes</h2>
        <p className="rotulo">Cards novos de revisão por dia</p>
        <div className="segmento">
          {OPCOES_NOVOS.map((n) => (
            <button
              key={n}
              className={p.config.novosPorDia === n ? 'on' : ''}
              onClick={() => setP((a) => ({ ...a, config: { ...a.config, novosPorDia: n } }))}
            >
              {n}
            </button>
          ))}
        </div>

        <p className="rotulo">Backup</p>
        <p className="ajuda">Seu progresso fica salvo só neste aparelho. Exporte um arquivo para guardar ou levar para outro celular.</p>
        <div className="botoes">
          <button className="btn secundario" onClick={exportar}>Exportar progresso</button>
          <button className="btn secundario" onClick={() => arquivo.current?.click()}>Importar</button>
          <input ref={arquivo} type="file" accept="application/json,.json" hidden onChange={(e) => importar(e.target.files?.[0])} />
        </div>
        {pendente && (
          <div className="confirmar" role="alertdialog" aria-label="Confirmar importação">
            <p>Substituir o progresso deste aparelho pelo do arquivo?</p>
            <div className="botoes">
              <button className="btn primario" onClick={() => { setP(pendente); setPendente(null); setAviso('Progresso importado.'); }}>Substituir</button>
              <button className="btn secundario" onClick={() => setPendente(null)}>Cancelar</button>
            </div>
          </div>
        )}
        {aviso && <p className="aviso" role="status">{aviso}</p>}
        {confirmarApagar ? (
          <div className="confirmar" role="alertdialog" aria-label="Confirmar exclusão">
            <p>Apagar todo o seu progresso de revisão e de questões? Isso não pode ser desfeito.</p>
            <div className="botoes">
              <button className="btn primario" onClick={zerar}>Apagar tudo</button>
              <button className="btn secundario" onClick={() => setConfirmarApagar(false)}>Cancelar</button>
            </div>
          </div>
        ) : (
          <button className="btn perigo" onClick={() => { setConfirmarApagar(true); setAviso(''); }}>Apagar progresso</button>
        )}
      </section>

      <p className="rodape">
        Conteúdo revisado em dezembro de 2026, com as leis em vigor nessa data (incluindo as Leis 15.272/2025,
        15.438/2026 e 15.472/2026). As questões são autorais, no estilo da FGV, e não são de provas oficiais.
        Confira sempre o texto atualizado da lei.
      </p>
    </>
  );
}
