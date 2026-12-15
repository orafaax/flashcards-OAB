import { useState } from 'react';
import type { Card } from './data/cards';
import { useProgresso } from './lib/store';
import { Inicio } from './screens/Inicio';
import { Estudo } from './screens/Estudo';
import { Estatisticas } from './screens/Estatisticas';
import { IconeCasa, IconeGrafico } from './icones';

type Aba = 'inicio' | 'stats';

export interface Sessao {
  titulo: string;
  fila: Card[];
}

export default function App() {
  const { p, setP, responder } = useProgresso();
  const [aba, setAba] = useState<Aba>('inicio');
  const [sessao, setSessao] = useState<Sessao | null>(null);

  if (sessao) {
    return <Estudo p={p} sessao={sessao} responder={responder} sair={() => setSessao(null)} />;
  }

  return (
    <div className="app">
      <main className="conteudo">
        {aba === 'inicio' ? <Inicio p={p} iniciar={setSessao} /> : <Estatisticas p={p} setP={setP} />}
      </main>
      <nav className="abas" aria-label="Navegação">
        <button className={aba === 'inicio' ? 'ativa' : ''} onClick={() => setAba('inicio')}>
          <IconeCasa /> Estudar
        </button>
        <button className={aba === 'stats' ? 'ativa' : ''} onClick={() => setAba('stats')}>
          <IconeGrafico /> Progresso
        </button>
      </nav>
    </div>
  );
}
