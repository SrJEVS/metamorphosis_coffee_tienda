import Link from "next/link";
import { Marca } from "./Marca";
import { Navegacion } from "./Navegacion";
import { sitio } from "@/data/sitio";
import { datosContacto, redesSociales } from "@/services/contacto";
import { rutaPublica } from "@/services/ruta-publica";

const menuMovil = [
  { titulo: "Inicio", ruta: "/" },
  { titulo: "Porqué Metamorphosis", ruta: "/porque-metamorphosis" },
  { titulo: "Cafés", ruta: "/cafes" },
  { titulo: "Merch", ruta: "/merch" },
] as const;

export function Pie() {
  const { whatsapp, correo } = datosContacto();
  const { facebook, instagram } = redesSociales();
  return (
    <footer className="pie">
      <div className="contenedor pie-interior">
        <div className="pie-marca" data-revelar="pie-marca">
          <Marca />
          <p>Café de especialidad de Costa Rica.</p>
        </div>
        <nav className="pie-nav-escritorio" aria-label="Navegación de pie de página" data-revelar="pie-escritorio">
          <Navegacion />
        </nav>
        {(whatsapp || facebook || instagram || correo) && <ul className="enlaces-pie pie-contacto" data-revelar="pie-contacto">
          {whatsapp && <li><a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
          {facebook && <li><a href={facebook}>Facebook</a></li>}
          {instagram && <li><a href={instagram}>Instagram</a></li>}
          {correo && <li><a href={`mailto:${correo}`}>Correo</a></li>}
        </ul>}
        <nav className="pie-nav-movil" aria-label="Navegación de pie de página">
          <div className="pie-grupo" data-revelar="pie-menu">
            <h2>Menú</h2>
            <Navegacion enlaces={menuMovil} />
          </div>
          <div className="pie-grupo" data-revelar="pie-ayuda">
            <h2>Ayuda</h2>
            <ul className="enlaces-nav">
              <li><a href={rutaPublica("/contacto/#envios")}>Envíos</a></li>
              <li><Link href="/contacto">Contacto</Link></li>
            </ul>
          </div>
          <div className="pie-grupo" data-revelar="pie-redes">
            <h2>Síguenos</h2>
            <ul className="enlaces-nav">
              <li>{facebook ? <a href={facebook}>Facebook</a> : <span>Facebook</span>}</li>
              <li>{instagram ? <a href={instagram}>Instagram</a> : <span>Instagram</span>}</li>
            </ul>
          </div>
        </nav>
        <div className="pie-legal" data-revelar="pie-legal">
          <small>© {new Date().getFullYear()} {sitio.nombre}. Todos los derechos reservados.</small>
          {process.env.GITHUB_PAGES_EXPORT === "1" && <small>Demostración de portafolio con datos de muestra.</small>}
        </div>
      </div>
    </footer>
  );
}
