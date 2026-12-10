import type { ReactNode } from "react";

const trazos = {
  sol: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" /></>,
  luna: <path d="M20.8 14.2A9 9 0 0 1 9.8 3.2a9 9 0 1 0 11 11Z" />,
  bolsa: <><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  cerrar: <path d="m6 6 12 12M18 6 6 18" />,
  flecha: <path d="M4 12h15m-6-6 6 6-6 6" />,
} satisfies Record<string, ReactNode>;

export function Icono({ nombre }: { nombre: keyof typeof trazos }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {trazos[nombre]}
    </svg>
  );
}
