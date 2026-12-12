import Link from "next/link";
import { FotoMerch } from "@/components/FotoMerch";
import { articulos, categoriasMerch, type Articulo } from "@/data/merch";
import { colones } from "@/services/precios";

export function Merch() {
  return (
    <section className="contenedor seccion">
      <h1 className="titulo-pagina">Merch</h1>
      <p>Ropa y accesorios con los colores y motivos del cafetal.</p>
      <p className="texto-secundario">Diseños y precios de muestra.</p>
      <nav className="merch-indice" aria-label="Categorías de merch">
        <ul>
          {categoriasMerch.map(({ id, nombre }) => <li key={id}><a href={`#${id}`}>{nombre}</a></li>)}
        </ul>
      </nav>
      {categoriasMerch.map(({ id, nombre }) => {
        const productos = articulos.filter(articulo => articulo.categoria === id);
        const deslizable = productos.length > 1;
        return (
          <section id={id} key={id} className="grupo-catalogo merch-grupo" aria-labelledby={`titulo-${id}`}>
            <div data-revelar={id}>
              <h2 id={`titulo-${id}`}>{nombre}</h2>
              {deslizable && <p className="guia-carrusel">Deslizá hacia la izquierda para ver más productos.</p>}
            </div>
            <div data-revelar={`tarjetas-${id}`} className={deslizable ? "cuadricula-productos carrusel-productos" : "cuadricula-productos"}>
              {productos.map(articulo => <TarjetaMerch key={articulo.id} articulo={articulo} />)}
            </div>
          </section>
        );
      })}
    </section>
  );
}

function TarjetaMerch({ articulo }: { articulo: Articulo }) {
  const ruta = `/merch/${articulo.id}`;
  return (
    <article className="tarjeta-producto">
      <Link href={ruta} className="foto-producto" aria-label={`Ver ${articulo.nombre.toLowerCase()}`}>
        <FotoMerch articulo={articulo} color={articulo.colores[0]} />
      </Link>
      <div className="tarjeta-cuerpo">
        <h3><Link href={ruta}>{articulo.nombre}</Link></h3>
        <div className="tarjeta-precio">
          <span>{articulo.colores.map(color => color.nombre).join(" · ")}</span>
          <strong className="precio">{colones(articulo.precio)}</strong>
        </div>
        <Link href={ruta} className="boton-secundario">Ver producto</Link>
      </div>
    </article>
  );
}
