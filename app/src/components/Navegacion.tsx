"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sitio } from "@/data/sitio";

export function Navegacion({ alNavegar }: { alNavegar?: () => void }) {
  const rutaActual = usePathname().replace(/\/$/, "") || "/";

  return (
    <ul className="enlaces-nav">
      {sitio.navegacion.map(({ titulo, ruta }) => {
        const activa = rutaActual === ruta;
        const seccion = ruta !== "/" && rutaActual.startsWith(`${ruta}/`);
        return (
          <li key={ruta}>
            <Link href={ruta} aria-current={activa ? "page" : seccion ? "location" : undefined} onClick={alNavegar}>
              {titulo}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
