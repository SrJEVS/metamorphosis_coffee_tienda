import { rutaPublica } from "@/services/ruta-publica";
import Image from "next/image";
import Link from "next/link";
import { Icono } from "@/components/Icono";
import { HeroMovimiento } from "@/components/HeroMovimiento";
import { Resena } from "@/components/Resena";
import { TarjetaCafe } from "@/components/TarjetaCafe";
import { cafes } from "@/data/cafes";
import { inicio } from "@/data/inicio";
import { resenasGenerales } from "@/data/resenas";
import { sitio } from "@/data/sitio";

export function Inicio() {
  return (
    <>
      <section className="hero" aria-labelledby="titulo-inicio">
        <div className="hero-texto">
          <h1 id="titulo-inicio">{sitio.inicio.titulo}<br /><em>{sitio.inicio.tituloCursiva}</em></h1>
          <p>{inicio.marca}<br />{inicio.mensaje}</p>
          <Link href="/cafes" className="boton">{sitio.inicio.accion}<Icono nombre="flecha" /></Link>
        </div>
        <HeroMovimiento pie={inicio.fotoPie}>
          <Image src={rutaPublica(inicio.foto)} alt={inicio.fotoAlt} fill preload sizes="(max-width: 1023px) 100vw, 48vw" />
        </HeroMovimiento>
      </section>
      <div className="contenedor seccion inicio-secciones">
        <section aria-labelledby="cafes-destacados">
          <div className="titulo-acciones">
            <div><h2 id="cafes-destacados">Cafés destacados</h2><p>Cafés de especialidad en bolsas de 250 g.</p></div>
            <Link href="/cafes" className="boton-secundario">Ver todos los cafés <Icono nombre="flecha" /></Link>
          </div>
          <div className="cuadricula-productos">
            {inicio.destacados.map(id => {
              const cafe = cafes.find(lote => lote.id === id);
              return cafe && <TarjetaCafe key={id} cafe={cafe} />;
            })}
          </div>
        </section>
        <section className="bloque-editorial">
          <Image src={rutaPublica(inicio.comercio.foto)} alt={inicio.comercio.alt} width={640} height={625} sizes="(max-width: 767px) 100vw, 50vw" />
          <div><h2>{inicio.comercio.titulo}</h2><p>{inicio.comercio.texto}</p><Link href="/porque-metamorphosis" className="boton">{inicio.comercio.accion}</Link></div>
        </section>
        <section className="bloque-editorial bloque-invertido">
          <div><h2>{inicio.recurrencia.titulo}</h2><p>{inicio.recurrencia.texto}</p><Link href="/cafes#entregas" className="boton-secundario">{inicio.recurrencia.accion} <Icono nombre="flecha" /></Link></div>
          <Image src={rutaPublica(inicio.recurrencia.foto)} alt={inicio.recurrencia.alt} width={631} height={622} sizes="(max-width: 767px) 100vw, 50vw" />
        </section>
        <section aria-labelledby="resenas-inicio">
          <h2 id="resenas-inicio">Reseñas</h2>
          <div className="resenas">{resenasGenerales.map(resena => <Resena key={resena.texto} {...resena} />)}</div>
        </section>
      </div>
    </>
  );
}
