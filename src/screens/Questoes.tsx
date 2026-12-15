import { useMemo, useState } from 'react';
import type { Sessao } from '../App';
import { Filtro, useFiltro } from '../components/Filtro';
import { OFICIAIS, QUESTOES, porOrigem, type Origem } from '../data/questoes';
import { montarSessaoQuestoes, type Progresso } from '../lib/store';

const QUANTIDADES = [10, 20, 40, 0]; // 0 = todas

function dataCurta(ms: number) {
  return new Date(ms).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

export function Questoes({ p, iniciar }: { p: Progresso; iniciar: (s: Sessao) => void }) {
  const { filtro, setFiltro, conjunto, nome } = useFiltro('vade-cards:filtro-questoes');
  const [qtd, setQtd] = useState(10);
  const [soErradas, setSoErradas] = useState(false);
  const [origem, setOrigemEstado] = useState<Origem>(
    () => (localStorage.getItem('vade-cards:origem') as Origem | null) ?? 'todas',
  );
  function setOrigem(o: Origem) {
    setOrigemEstado(o);
    localStorage.setItem('vade-cards:origem', o);
  }

  const disponiveis = useMemo(
    () => porOrigem(conjunto ? QUESTOES.filter((q) => conjunto.has(q.d)) : QUESTOES, origem),
    [conjunto, origem],
  );
  const erradas = disponiveis.filter((q) => p.questoes[q.id] && !p.questoes[q.id].ultima).length;
  const feitas = disponiveis.filter((q) => p.questoes[q.id]).length;
  const base = soErradas ? erradas : disponiveis.length;
  const vaiFazer = qtd === 0 ? base : Math.min(qtd, base);

  const todas = Object.values(p.questoes);
  const resp = todas.reduce((s, e) => s + e.n, 0);
  const ok = todas.reduce((s, e) => s + e.ok, 0);

  function comecar() {
    const fila = montarSessaoQuestoes(p, conjunto, qtd === 0 ? Infinity : qtd, soErradas, origem);
    iniciar({ tipo: 'questoes', titulo: nome, fila });
  }

  return (
    <>
      <header className="topo">
        <div>
          <p className="sobretitulo">Vade Cards · OAB 1ª fase</p>
          <h1 className="marca">Questões</h1>
        </div>
      </header>

      <section className="painel">
        <p className="rotulo-painel">{nome}</p>
        <div className="numeros">
          <div><strong>{feitas}/{disponiveis.length}</strong><span>já respondidas</span></div>
          <div><strong>{erradas}</strong><span>para refazer</span></div>
          <div><strong>{resp ? Math.round((ok / resp) * 100) : 0}%</strong><span>acerto geral</span></div>
        </div>
        <button className="btn primario grande" onClick={comecar} disabled={vaiFazer === 0}>
          {vaiFazer === 0 ? 'Nenhuma questão com esse filtro' : `Responder ${vaiFazer} ${vaiFazer === 1 ? 'questão' : 'questões'}`}
        </button>
      </section>

      <section>
        <h2>De onde vêm as questões</h2>
        <div className="segmento">
          {([
            ['todas', 'Todas'],
            ['fgv', 'Provas da FGV'],
            ['autorais', 'Autorais'],
          ] as [Origem, string][]).map(([o, rotulo]) => (
            <button key={o} className={origem === o ? 'on' : ''} onClick={() => setOrigem(o)}>
              {rotulo}
            </button>
          ))}
        </div>
        <p className="ajuda">
          {OFICIAIS.length} questões oficiais do 35º ao 47º Exame, com o gabarito definitivo da FGV (sem as anuladas e
          as desatualizadas pela lei), mais questões autorais no mesmo estilo, com explicação.
        </p>
      </section>

      <section>
        <h2>Quantas questões</h2>
        <div className="segmento">
          {QUANTIDADES.map((n) => (
            <button key={n} className={qtd === n ? 'on' : ''} onClick={() => setQtd(n)}>
              {n === 0 ? 'Todas' : n}
            </button>
          ))}
        </div>
        <label className="alternador">
          <input type="checkbox" checked={soErradas} onChange={(e) => setSoErradas(e.target.checked)} />
          <span>Só as que errei da última vez ({erradas})</span>
        </label>
        <p className="ajuda">
          Primeiro vêm as que você errou e as que nunca fez. Nas autorais, as alternativas mudam de ordem a cada vez;
          nas oficiais, ficam como na prova.
        </p>
      </section>

      <Filtro filtro={filtro} setFiltro={setFiltro} />

      {p.sessoes.length > 0 && (
        <section>
          <h2>Últimas sessões</h2>
          <ul className="historico">
            {p.sessoes.slice(0, 8).map((s) => {
              const pct = Math.round((s.acertos / s.total) * 100);
              return (
                <li key={s.em}>
                  <span className="h-data">{dataCurta(s.em)}</span>
                  <span className="h-nome">{s.filtro}</span>
                  <span className={`h-nota ${pct >= 50 ? 'boa' : 'ruim'}`}>{s.acertos}/{s.total} · {pct}%</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
