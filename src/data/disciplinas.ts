export interface Disciplina {
  id: string;
  nome: string;
  curto: string;
  /** número de questões da disciplina na prova objetiva (80 no total) */
  peso: number;
}

// Distribuição das 80 questões da 1ª fase, estável desde o 38º Exame (quando entraram
// Eleitoral, Financeiro e Previdenciário). O edital não fixa esses números, mas a FGV
// tem repetido a mesma divisão nas últimas edições. Atualize aqui se ela mudar.
export const DISCIPLINAS: Disciplina[] = [
  { id: 'etica', nome: 'Ética Profissional', curto: 'Ética', peso: 8 },
  { id: 'constitucional', nome: 'Direito Constitucional', curto: 'Constitucional', peso: 6 },
  { id: 'civil', nome: 'Direito Civil', curto: 'Civil', peso: 6 },
  { id: 'proc-civil', nome: 'Processo Civil', curto: 'Proc. Civil', peso: 6 },
  { id: 'penal', nome: 'Direito Penal', curto: 'Penal', peso: 6 },
  { id: 'proc-penal', nome: 'Processo Penal', curto: 'Proc. Penal', peso: 6 },
  { id: 'trabalho', nome: 'Direito do Trabalho', curto: 'Trabalho', peso: 5 },
  { id: 'proc-trabalho', nome: 'Processo do Trabalho', curto: 'Proc. Trabalho', peso: 5 },
  { id: 'administrativo', nome: 'Direito Administrativo', curto: 'Administrativo', peso: 5 },
  { id: 'tributario', nome: 'Direito Tributário', curto: 'Tributário', peso: 5 },
  { id: 'empresarial', nome: 'Direito Empresarial', curto: 'Empresarial', peso: 4 },
  { id: 'humanos', nome: 'Direitos Humanos', curto: 'Dir. Humanos', peso: 2 },
  { id: 'eca', nome: 'Estatuto da Criança e do Adolescente', curto: 'ECA', peso: 2 },
  { id: 'consumidor', nome: 'Direito do Consumidor', curto: 'Consumidor', peso: 2 },
  { id: 'ambiental', nome: 'Direito Ambiental', curto: 'Ambiental', peso: 2 },
  { id: 'internacional', nome: 'Direito Internacional', curto: 'Internacional', peso: 2 },
  { id: 'filosofia', nome: 'Filosofia do Direito', curto: 'Filosofia', peso: 2 },
  { id: 'eleitoral', nome: 'Direito Eleitoral', curto: 'Eleitoral', peso: 2 },
  { id: 'financeiro', nome: 'Direito Financeiro', curto: 'Financeiro', peso: 2 },
  { id: 'previdenciario', nome: 'Direito Previdenciário', curto: 'Previdenciário', peso: 2 },
];

export const DISC_POR_ID: Record<string, Disciplina> = Object.fromEntries(
  DISCIPLINAS.map((d) => [d.id, d]),
);
