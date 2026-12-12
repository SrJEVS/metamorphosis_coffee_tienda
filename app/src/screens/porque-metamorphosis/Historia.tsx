import { rutaPublica } from "@/services/ruta-publica";
import Image from "next/image";
import { historia } from "@/data/historia";

export function Historia() {
  return (
    <article className="contenedor seccion historia">
      <header className="detalle-columnas historia-intro">
        <div><h1 className="titulo-pagina">{historia.titulo}</h1><p>{historia.introduccion}</p></div>
        <Image src={rutaPublica(historia.finca)} width={631} height={623} alt="Finca de café en una ladera de montaña" sizes="(max-width: 767px) 100vw, 48vw" />
      </header>
      <section>
        <h2 data-revelar="historias">Historias de finca</h2>
        <div className="cuadricula-productos" data-revelar="capitulos">
          {historia.capitulos.map(capitulo => (
            <article className="capitulo" key={capitulo.titulo}>
              <Image src={rutaPublica(capitulo.foto)} width={630} height={623} alt={capitulo.alt} sizes="(max-width: 767px) 100vw, 47vw" />
              <h3>{capitulo.titulo}</h3><p>{capitulo.descripcion}</p>
            </article>
          ))}
        </div>
        <p className="texto-secundario" data-revelar="nota-fincas">Imágenes de referencia. Las historias y fotografías de las fincas se incorporarán cuando estén autorizadas.</p>
      </section>
      <section>
        <h2 data-revelar="proceso">De la cereza a la taza</h2>
        <ol className="proceso">
          {historia.proceso.map((etapa, index) => (
            <li key={etapa.titulo} data-revelar={`etapa-${index}`}>
              <Image src={rutaPublica(etapa.foto)} width={300} height={225} alt={etapa.alt} sizes="(max-width: 767px) 28vw, 20vw" />
              <div><h3>{etapa.titulo}</h3><p>{etapa.descripcion}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="historia-sello" data-revelar="mariposa">
        <span className="imagen-sello" aria-hidden="true" />
        <div><h2>{historia.mariposa.titulo}</h2><p>{historia.mariposa.descripcion}</p></div>
      </section>
    </article>
  );
}
