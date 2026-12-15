import { useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { CARDS } from '../data/cards';
import { chaveDia, hoje } from '../lib/srs';
import { resumoDisciplinas, sequencia, validar, type Progresso } from '../lib/store';

const OPCOES_NOVOS = [5, 10, 15, 20, 30];
const DIAS_GRAFICO = 14;
const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

interface Props {
  p: Progresso;
  setP: Dispatch<SetStateAction<Progresso>>;
}

export function Estatisticas({ p, setP }: Props) {
  const resumo = useMemo(() => resumoDisciplinas(p), [p]);
  const arquivo = useRef<HTMLInputElement>(null);
  const [aviso, setAviso] = useState('');

  const respostas = resumo.reduce((s, d) => s + d.respostas, 0);
  const acertos = resumo.reduce((s, d) => s + d.acertos, 0);
  const dominados = resumo.reduce((s, d) => s + d.dominados, 0);
  const vistos = resumo.reduce((s, d) => s + d.vistos, 0);

  const d0 = hoje();
  const dias = Array.from({ length: DIAS_GRAFICO }, (_, i) => {
    const dia = d0 - (DIAS_GRAFICO - 1 - i);
    const reg = p.dias[chaveDia(dia)];
    return { dia, rev: reg?.rev ?? 0, ok: reg?.ok ?? 0 };
  });
  const maximo = Math.max(1, ...dias.map((d) => d.rev));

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
      if (!confirm('Substituir o progresso deste aparelho pelo do arquivo?')) return;
      setP(dados);
      setAviso('Progresso importado.');
    } catch {
      setAviso('Não consegui ler esse arquivo. Use um arquivo exportado pelo Vade Cards.');
    } finally {
      if (arquivo.current) arquivo.current.value = '';
    }
  }

  function zerar() {
    if (confirm('Apagar todo o seu progresso? Isso não pode ser desfeito.')) {
      setP((a) => ({ v: 1, cards: {}, dias: {}, config: a.config }));
      setAviso('Progresso apagado.');
    }
  }

  return (
    <>
      <header className="topo">
        <div>
          <h1 className="marca">Progresso</h1>
          <p className="sub">{CARDS.length} cards em {resumo.length} disciplinas</p>
        </div>
      </header>

      <section className="blocos">
        <div className="bloco"><strong>{sequencia(p)}</strong><span>dias seguidos</span></div>
        <div className="bloco"><strong>{respostas ? Math.round((acertos / respostas) * 100) : 0}%</strong><span>de acerto</span></div>
        <div className="bloco"><strong>{vistos}</strong><span>cards vistos</span></div>
        <div className="bloco"><strong>{dominados}</strong><span>dominados</span></div>
      </section>

      <section>
        <h2>Últimos {DIAS_GRAFICO} dias</h2>
        <div className="grafico" role="img" aria-label="Respostas por dia nos últimos 14 dias">
          {dias.map((d) => (
            <div key={d.dia} className="coluna" title={`${chaveDia(d.dia)}: ${d.rev} respostas, ${d.ok} acertos`}>
              <span className="valor">{d.rev || ''}</span>
              <div className="pilha" style={{ height: `${(d.rev / maximo) * 100}%` }}>
                <span className="erro" style={{ flex: d.rev - d.ok }} />
                <span className="ok" style={{ flex: d.ok }} />
              </div>
              <span className="dia-rot">{SEMANA[new Date(d.dia * 864e5).getUTCDay()]}</span>
            </div>
          ))}
        </div>
        <p className="legenda"><span><i className="ok" /> acertos</span><span><i className="erro" /> erros</span></p>
      </section>

      <section>
        <h2>Por disciplina</h2>
        <ul className="tabela-disc">
          {resumo.map((d) => (
            <li key={d.id}>
              <span className="nome">{d.curto}</span>
              <span className="barra" aria-hidden>
                <span className="dominado" style={{ width: `${(d.dominados / d.total) * 100}%` }} />
                <span className="visto" style={{ width: `${((d.vistos - d.dominados) / d.total) * 100}%` }} />
              </span>
              <span className="pct">{d.respostas ? `${Math.round((d.acertos / d.respostas) * 100)}%` : '—'}</span>
            </li>
          ))}
        </ul>
        <p className="legenda"><span><i className="dominado" /> dominado (revisão a 21+ dias)</span><span><i className="visto" /> em estudo</span><span>% = taxa de acerto</span></p>
      </section>

      <section>
        <h2>Ajustes</h2>
        <p className="rotulo">Cards novos por dia</p>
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
        {aviso && <p className="aviso" role="status">{aviso}</p>}
        <button className="btn perigo" onClick={zerar}>Apagar progresso</button>
      </section>

      <p className="rodape">
        Os cards resumem a legislação e a jurisprudência para revisão rápida. Confira sempre o texto atualizado da lei.
      </p>
    </>
  );
}
