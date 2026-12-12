import { rutaPublica } from "@/services/ruta-publica";
import { Resena } from "@/components/Resena";
import { resenasPorCafe } from "@/data/resenas";
import Image from "next/image";
import Link from "next/link";
import { FormularioResena } from "@/components/FormularioResena";
import { GaleriaCafe } from "@/components/GaleriaCafe";
import { SelectorCafe } from "@/components/SelectorCafe";
import { pesoCafe, type Cafe } from "@/data/cafes";
import { colones } from "@/services/precios";

export function FichaCafe({ cafe }: { cafe: Cafe }) {
  const resenas = resenasPorCafe[cafe.id];
  const porConfirmar = "Por confirmar";
  const ficha = [
    ["Variedad", cafe.variedad], ["Proceso", cafe.proceso], ["Región", cafe.region],
    ["Altura", cafe.altura ?? porConfirmar], ["Notas de cata", cafe.notas.join(", ")],
    ["Puntuación SCA", cafe.sca ?? porConfirmar], ["Productor", cafe.productor ?? porConfirmar],
    ["Fecha de tueste", cafe.fechaTueste ?? porConfirmar],
  ];
  return (
    <div className="contenedor seccion ficha-cafe">
      <Link href="/cafes" className="volver">← Cafés</Link>
      <div className="detalle-columnas">
        <GaleriaCafe cafe={cafe} />
        <section className="detalle-compra" data-revelar="opciones-cafe">
          <div className="etiquetas">
            <span className={`etiqueta ${cafe.linea === "Premium" ? "etiqueta-premium" : ""}`}>{cafe.linea}</span>
            {cafe.limitado && <span className="texto-premium">Lote limitado</span>}
          </div>
          <h1 className="titulo-pagina">{cafe.nombre}</h1>
          <p>{cafe.notas.join(", ")}</p>
          <p><strong className="precio">{colones(cafe.precio)}</strong> · {pesoCafe}</p>
          <SelectorCafe cafe={cafe} />
        </section>
      </div>
      <section className="grupo-catalogo" data-revelar="ficha-tecnica">
        <h2>Ficha técnica</h2>
        <dl className="ficha-tecnica">{ficha.map(([etiqueta, valor]) => <div key={etiqueta}><dt>{etiqueta}</dt><dd>{valor}</dd></div>)}</dl>
      </section>
      <section className="bloque-productor productor-con-foto" data-revelar="productores"><Image src={rutaPublica("/images/productores/persona.jpg")} alt="Retrato de referencia en un cafetal" width={630} height={623} sizes="(max-width: 767px) 100vw, 45vw" /><div>
        <h2>Quienes lo cultivan</h2>
        <p>Pagamos a los productores el precio que piden. La historia de este lote está pendiente de confirmación.</p>
        <Link className="boton-secundario" href="/porque-metamorphosis">Conocé nuestra historia</Link></div>
      </section>
      <section className="detalle-columnas resenas-ficha" data-revelar="resenas-cafe">
        <div>
          <h2>Reseñas del café</h2>
          {resenas?.length ? resenas.map(resena => <Resena key={resena.texto} {...resena} />) : <p>Este café aún no tiene reseñas publicadas.</p>}
        </div>
        <FormularioResena producto={cafe.id} />
      </section>
    </div>
  );
}
