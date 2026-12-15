export interface Disciplina {
  id: string;
  nome: string;
  curto: string;
}

// Ordem aproximada do peso na prova da 1ª fase.
export const DISCIPLINAS: Disciplina[] = [
  { id: 'etica', nome: 'Ética Profissional', curto: 'Ética' },
  { id: 'constitucional', nome: 'Direito Constitucional', curto: 'Constitucional' },
  { id: 'civil', nome: 'Direito Civil', curto: 'Civil' },
  { id: 'proc-civil', nome: 'Processo Civil', curto: 'Proc. Civil' },
  { id: 'penal', nome: 'Direito Penal', curto: 'Penal' },
  { id: 'proc-penal', nome: 'Processo Penal', curto: 'Proc. Penal' },
  { id: 'trabalho', nome: 'Direito do Trabalho', curto: 'Trabalho' },
  { id: 'proc-trabalho', nome: 'Processo do Trabalho', curto: 'Proc. Trabalho' },
  { id: 'administrativo', nome: 'Direito Administrativo', curto: 'Administrativo' },
  { id: 'tributario', nome: 'Direito Tributário', curto: 'Tributário' },
  { id: 'empresarial', nome: 'Direito Empresarial', curto: 'Empresarial' },
  { id: 'humanos', nome: 'Direitos Humanos', curto: 'Dir. Humanos' },
  { id: 'eca', nome: 'Estatuto da Criança e do Adolescente', curto: 'ECA' },
  { id: 'consumidor', nome: 'Direito do Consumidor', curto: 'Consumidor' },
  { id: 'ambiental', nome: 'Direito Ambiental', curto: 'Ambiental' },
  { id: 'internacional', nome: 'Direito Internacional', curto: 'Internacional' },
  { id: 'filosofia', nome: 'Filosofia do Direito', curto: 'Filosofia' },
];

export const DISC_POR_ID: Record<string, Disciplina> = Object.fromEntries(
  DISCIPLINAS.map((d) => [d.id, d]),
);
