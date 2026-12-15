import { useEffect, useState } from 'react';
import { DISCIPLINAS } from '../data/disciplinas';

export function useFiltro(chave: string) {
  const [filtro, setFiltro] = useState<string[]>(() => {
    try {
      const f = JSON.parse(localStorage.getItem(chave) ?? '[]');
      return Array.isArray(f) ? f.filter((id) => DISCIPLINAS.some((d) => d.id === id)) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => localStorage.setItem(chave, JSON.stringify(filtro)), [chave, filtro]);
  const conjunto = filtro.length ? new Set(filtro) : null;
  const nome = filtro.length === 0
    ? 'Todas as disciplinas'
    : filtro.length === 1 ? DISCIPLINAS.find((d) => d.id === filtro[0])!.nome : `${filtro.length} disciplinas`;
  return { filtro, setFiltro, conjunto, nome };
}

export function Filtro({ filtro, setFiltro }: { filtro: string[]; setFiltro: (f: string[]) => void }) {
  function alternar(id: string) {
    setFiltro(filtro.includes(id) ? filtro.filter((x) => x !== id) : [...filtro, id]);
  }
  return (
    <section>
      <div className="titulo-secao">
        <h2>Disciplinas</h2>
        {filtro.length > 0 && <button className="link" onClick={() => setFiltro([])}>Limpar</button>}
      </div>
      <div className="chips">
        <button className={`chip ${filtro.length === 0 ? 'on' : ''}`} onClick={() => setFiltro([])} aria-pressed={filtro.length === 0}>
          Todas
        </button>
        {DISCIPLINAS.map((d) => (
          <button
            key={d.id}
            className={`chip ${filtro.includes(d.id) ? 'on' : ''}`}
            onClick={() => alternar(d.id)}
            aria-pressed={filtro.includes(d.id)}
            title={`${d.peso} de 80 questões na prova`}
          >
            {d.curto}<span className="peso">{d.peso}</span>
          </button>
        ))}
      </div>
      <p className="ajuda">
        O número ao lado é quantas questões a disciplina tem na prova. Com <strong>Todas</strong> (ou várias
        disciplinas), o sorteio segue esse peso: Ética aparece cerca de 4 vezes mais que uma disciplina de 2 questões.
      </p>
    </section>
  );
}
