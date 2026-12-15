import { useState } from 'react';
import type { CardRevisao } from './data/revisao';
import type { Questao } from './data/questoes';
import { useProgresso } from './lib/store';
import { Revisao } from './screens/Revisao';
import { EstudoRevisao } from './screens/EstudoRevisao';
import { Questoes } from './screens/Questoes';
import { SessaoQuestoes } from './screens/SessaoQuestoes';
import { Progresso } from './screens/Progresso';
import { Treino, type ModoTreino } from './screens/Treino';
import { IconeCards, IconeGrafico, IconeQuestoes } from './icones';

type Aba = 'revisao' | 'questoes' | 'progresso';

export type Sessao =
  | { tipo: 'revisao'; titulo: string; fila: CardRevisao[] }
  | { tipo: 'questoes'; titulo: string; fila: Questao[] }
  | { tipo: 'treino'; modo: ModoTreino; titulo: string; fila: CardRevisao[] };

const ABAS: { id: Aba; rotulo: string; Icone: () => JSX.Element }[] = [
  { id: 'revisao', rotulo: 'Revisão', Icone: IconeCards },
  { id: 'questoes', rotulo: 'Questões', Icone: IconeQuestoes },
  { id: 'progresso', rotulo: 'Progresso', Icone: IconeGrafico },
];

export default function App() {
  const prog = useProgresso();
  const { p, setP } = prog;
  const [aba, setAba] = useState<Aba>('revisao');
  const [sessao, setSessao] = useState<Sessao | null>(null);

  if (sessao?.tipo === 'revisao') {
    return (
      <EstudoRevisao
        p={p}
        titulo={sessao.titulo}
        filaInicial={sessao.fila}
        responder={prog.responderCard}
        setSentido={(s) => setP((a) => ({ ...a, config: { ...a.config, sentido: s } }))}
        sair={() => setSessao(null)}
      />
    );
  }
  if (sessao?.tipo === 'treino') {
    return (
      <Treino
        key={sessao.fila.map((c) => c.id).join()}
        modo={sessao.modo}
        titulo={sessao.titulo}
        fila={sessao.fila}
        responder={prog.responderCard}
        sair={() => setSessao(null)}
      />
    );
  }
  if (sessao?.tipo === 'questoes') {
    return (
      <SessaoQuestoes
        key={sessao.fila.map((q) => q.id).join()}
        titulo={sessao.titulo}
        fila={sessao.fila}
        responder={prog.responderQuestao}
        registrar={prog.registrarSessao}
        refazer={(fila) => setSessao({ tipo: 'questoes', titulo: 'Refazendo as erradas', fila })}
        sair={() => setSessao(null)}
      />
    );
  }

  return (
    <div className="app">
      <main className="conteudo">
        {aba === 'revisao' && <Revisao p={p} setP={setP} iniciar={setSessao} />}
        {aba === 'questoes' && <Questoes p={p} iniciar={setSessao} />}
        {aba === 'progresso' && <Progresso p={p} setP={setP} />}
      </main>
      <nav className="abas" aria-label="Navegação">
        {ABAS.map(({ id, rotulo, Icone }) => (
          <button key={id} className={aba === id ? 'ativa' : ''} onClick={() => setAba(id)} aria-current={aba === id ? 'page' : undefined}>
            <Icone /> {rotulo}
          </button>
        ))}
      </nav>
    </div>
  );
}
