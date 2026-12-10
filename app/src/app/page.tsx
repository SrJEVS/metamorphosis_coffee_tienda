import { sitio } from "@/data/sitio";

export default function Inicio() {
  return (
    <section className="contenedor seccion presentacion">
      <h1>{sitio.inicio.titulo}<br /><em>{sitio.inicio.tituloCursiva}</em></h1>
      <p>{sitio.descripcion}</p>
    </section>
  );
}
