const base = {
  width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
};

export const IconeCards = () => (
  <svg {...base}><rect x="4" y="5" width="13" height="16" rx="2" /><path d="M8 3h10a2 2 0 0 1 2 2v13" /></svg>
);
export const IconeQuestoes = () => (
  <svg {...base}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8.5l1.5 1.5L12 7.5M8 15.5l1.5 1.5 2.5-2.5M14.5 9h2M14.5 16h2" /></svg>
);
export const IconeGrafico = () => (
  <svg {...base}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
);
export const IconeFechar = () => (
  <svg {...base}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const IconeInfo = () => (
  <svg {...base} width={20} height={20}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.5v.5" /></svg>
);
export const IconeInverter = () => (
  <svg {...base} width={18} height={18}><path d="M4 8h14l-3-3M20 16H6l3 3" /></svg>
);
export const IconeChama = () => (
  <svg {...base} width={18} height={18}>
    <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.6 2.4-4.6.3 1.6 1.2 2.6 2.1 2.6 0-3 .5-5.5.5-8z" />
  </svg>
);
export const IconeCheck = ({ tamanho = 28 }: { tamanho?: number }) => (
  <svg {...base} width={tamanho} height={tamanho}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const IconeX = ({ tamanho = 18 }: { tamanho?: number }) => (
  <svg {...base} width={tamanho} height={tamanho}><path d="M7 7l10 10M17 7L7 17" /></svg>
);
export const IconeSeta = () => (
  <svg {...base} width={18} height={18}><path d="M9 6l6 6-6 6" /></svg>
);
