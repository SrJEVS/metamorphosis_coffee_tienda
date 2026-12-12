import { FormularioContacto } from "@/components/FormularioContacto";
import { Icono } from "@/components/Icono";
import { contacto } from "@/data/contacto";
import { datosContacto } from "@/services/contacto";

export function Contacto() {
  const { correo, whatsapp, instagram } = datosContacto();
  return (
    <div className="contenedor seccion pantalla-contacto">
      <h1 className="titulo-pagina">{contacto.titulo}</h1>
      <p>{contacto.introduccion}</p>
      <div className="detalle-columnas contacto-columnas" data-revelar="canales-de-contacto">
        <FormularioContacto correo={correo} />
        <section className="contacto-directo">
          <h2>{contacto.directo}</h2>
          <p>{contacto.directoTexto}</p>
          {whatsapp ? <a className="boton-secundario" href={whatsapp} target="_blank" rel="noopener noreferrer">Abrir WhatsApp <Icono nombre="flecha" /></a> : <p>El número oficial de WhatsApp se confirmará aquí.</p>}
          {correo && <p><a href={`mailto:${correo}`}>{correo}</a></p>}
          {instagram && <p><a href={instagram}>Instagram</a></p>}
          <p>Envíos solo dentro de Costa Rica.</p>
        </section>
      </div>
      <section className="preguntas" aria-labelledby="preguntas-titulo" data-revelar="preguntas">
        <h2 id="preguntas-titulo">Preguntas frecuentes</h2>
        {contacto.preguntas.map(({ titulo, respuesta }, index) => (
          <details key={titulo} name="preguntas-contacto" open={index === 0}>
            <summary>{titulo}</summary>
            <p id={index === 0 ? "envios" : undefined}>{respuesta}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
