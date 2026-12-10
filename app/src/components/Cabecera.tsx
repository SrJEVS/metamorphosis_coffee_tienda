import Link from "next/link";
import { Icono } from "./Icono";
import { Marca } from "./Marca";
import { MenuMovil } from "./MenuMovil";
import { Navegacion } from "./Navegacion";
import { SelectorTema } from "./SelectorTema";

export function Cabecera() {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera-interior">
        <Marca />
        <nav className="nav-escritorio" aria-label="Navegación principal">
          <Navegacion />
        </nav>
        <div className="cabecera-controles">
          <SelectorTema />
          <Link href="/pedido" className="boton-icono boton-carrito" aria-label="Ver carrito, 0 productos">
            <Icono nombre="bolsa" /><span aria-hidden="true">0</span>
          </Link>
          <MenuMovil />
        </div>
      </div>
    </header>
  );
}
