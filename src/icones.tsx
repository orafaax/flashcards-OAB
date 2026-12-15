const base = {
  width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true,
};

export const IconeCasa = () => (
  <svg {...base}><rect x="4" y="5" width="13" height="16" rx="2" /><path d="M8 3h10a2 2 0 0 1 2 2v13" /></svg>
);
export const IconeGrafico = () => (
  <svg {...base}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
);
export const IconeFechar = () => (
  <svg {...base}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const IconeChama = () => (
  <svg {...base} width={18} height={18}>
    <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.6 2.4-4.6.3 1.6 1.2 2.6 2.1 2.6 0-3 .5-5.5.5-8z" />
  </svg>
);
export const IconeCheck = () => (
  <svg {...base} width={28} height={28}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
