"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sitio } from "@/data/sitio";

export function Navegacion({ alNavegar, enlaces = sitio.navegacion }: {
  alNavegar?: () => void;
  enlaces?: readonly { titulo: string; ruta: string }[];
}) {
  const rutaActual = usePathname().replace(/\/$/, "") || "/";

  return (
    <ul className="enlaces-nav">
      {enlaces.map(({ titulo, ruta }) => {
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
