import type { Metadata } from "next";
import { Catalogo } from "@/screens/cafes/Catalogo";

export const metadata: Metadata = {
  title: "Cafés",
  description: "Explorá las líneas Regular y Premium de café de especialidad de Costa Rica, en bolsas de 250 g.",
};

export default function PaginaCafes() {
  return (
    <div className="contenedor seccion pagina-catalogo">
      <h1 className="titulo-pagina">Cafés</h1>
      <p>{metadata.description}</p>
      <Catalogo />
      <section id="entregas" className="bloque-productor" data-revelar="entregas">
        <h2>Entregas recurrentes</h2>
        <p>Elegí una frecuencia semanal, quincenal o mensual desde la ficha de tu café. Coordinamos los detalles por WhatsApp.</p>
      </section>
    </div>
  );
}
