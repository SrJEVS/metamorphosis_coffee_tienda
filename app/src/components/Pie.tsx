import Link from "next/link";
import { Marca } from "./Marca";
import { sitio } from "@/data/sitio";

export function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie-interior">
        <div>
          <Marca />
          <p>Café de especialidad de Costa Rica.</p>
        </div>
        <nav aria-label="Navegación de pie de página">
          <ul className="enlaces-pie">
            {sitio.navegacion.map(({ titulo, ruta }) => <li key={ruta}><Link href={ruta}>{titulo}</Link></li>)}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
