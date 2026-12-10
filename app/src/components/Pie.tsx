import Link from "next/link";
import { Marca } from "./Marca";
import { sitio } from "@/data/sitio";
import { datosContacto } from "@/services/contacto";

export function Pie() {
  const { whatsapp, instagram, correo } = datosContacto();
  return (
    <footer className="pie">
      <div className="contenedor pie-interior">
        <div>
          <Marca />
          <p>Café de especialidad de Costa Rica.</p>
          {process.env.GITHUB_PAGES_EXPORT === "1" && <p>Demostración de portafolio con datos de muestra.</p>}
        </div>
        <nav aria-label="Navegación de pie de página">
          <ul className="enlaces-pie">
            {sitio.navegacion.map(({ titulo, ruta }) => <li key={ruta}><Link href={ruta}>{titulo}</Link></li>)}
          </ul>
        </nav>
        {(whatsapp || instagram || correo) && <ul className="enlaces-pie">
          {whatsapp && <li><a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
          {instagram && <li><a href={instagram}>Instagram</a></li>}
          {correo && <li><a href={`mailto:${correo}`}>Correo</a></li>}
        </ul>}
      </div>
    </footer>
  );
}
