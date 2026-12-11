import { Marca } from "./Marca";
import { Navegacion } from "./Navegacion";
import { sitio } from "@/data/sitio";
import { datosContacto } from "@/services/contacto";

export function Pie() {
  const { whatsapp, instagram, correo } = datosContacto();
  return (
    <footer className="pie">
      <div className="contenedor pie-interior">
        <div className="pie-marca">
          <Marca />
          <p>Café de especialidad de Costa Rica.</p>
        </div>
        <nav aria-label="Navegación de pie de página">
          <Navegacion />
        </nav>
        {(whatsapp || instagram || correo) && <ul className="enlaces-pie pie-contacto">
          {whatsapp && <li><a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
          {instagram && <li><a href={instagram}>Instagram</a></li>}
          {correo && <li><a href={`mailto:${correo}`}>Correo</a></li>}
        </ul>}
        <div className="pie-legal">
          <small>© {new Date().getFullYear()} {sitio.nombre}. Todos los derechos reservados.</small>
          {process.env.GITHUB_PAGES_EXPORT === "1" && <small>Demostración de portafolio con datos de muestra.</small>}
        </div>
      </div>
    </footer>
  );
}
