import { Carrito } from "@/screens/carrito/Carrito";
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
          <Carrito />
          <MenuMovil />
        </div>
      </div>
    </header>
  );
}
