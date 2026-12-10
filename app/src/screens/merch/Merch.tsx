import Link from "next/link";
import { FotoMerch } from "@/components/FotoMerch";
import { articulos } from "@/data/merch";
import { colones } from "@/services/precios";

export function Merch() {
  return (
    <section className="contenedor seccion">
      <h1 className="titulo-pagina">Merch</h1>
      <p>Ropa y accesorios para llevar Metamorphosis.</p>
      <div className="cuadricula-productos">
        {articulos.map(articulo => {
          const ruta = `/merch/${articulo.id}`;
          return (
            <article key={articulo.id} className="tarjeta-producto">
              <Link href={ruta} className="foto-producto" aria-label={`Ver ${articulo.nombre.toLowerCase()}`}><FotoMerch articulo={articulo} color={articulo.colores[0]} /></Link>
              <div className="tarjeta-cuerpo">
                <h3><Link href={ruta}>{articulo.nombre}</Link></h3>
                <div className="tarjeta-precio"><span>{articulo.colores.map(color => color.nombre).join(" · ")}</span><strong className="precio">{colones(articulo.precio)}</strong></div>
                <Link href={ruta} className="boton-secundario">Elegir opciones</Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
