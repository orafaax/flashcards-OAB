import { useEffect, useRef, type ReactNode } from 'react';
import { IconeFechar } from '../icones';

/** Painel que sobe da parte de baixo da tela (usado no botão de explicação). */
export function Folha({ titulo, aberta, fechar, children }: {
  titulo: string;
  aberta: boolean;
  fechar: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!aberta) return;
    ref.current?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        fechar();
      }
    };
    window.addEventListener('keydown', tecla, true);
    return () => window.removeEventListener('keydown', tecla, true);
  }, [aberta, fechar]);

  if (!aberta) return null;
  return (
    <div className="folha-fundo" onClick={fechar}>
      <div
        className="folha"
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        tabIndex={-1}
        ref={ref}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="folha-topo">
          <h3>{titulo}</h3>
          <button className="icone" onClick={fechar} aria-label="Fechar"><IconeFechar /></button>
        </div>
        <div className="folha-corpo">{children}</div>
      </div>
    </div>
  );
}
