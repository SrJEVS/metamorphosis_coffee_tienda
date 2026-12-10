import { rutaPublica } from "@/services/ruta-publica";
import Image from "next/image";
import type { Articulo } from "@/data/merch";

export function FotoMerch({ articulo, color, detalle = false }: {
  articulo: Articulo;
  color: Articulo["colores"][number];
  detalle?: boolean;
}) {
  return (
    <div className={`foto-merch foto-merch-${articulo.id}${detalle ? " foto-merch-detalle" : ""}`}>
      <Image src={rutaPublica(color.foto)} alt={`${articulo.nombre} en ${color.nombre.toLowerCase()}${detalle ? ", detalle" : ""}`} fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 640px" />
      {articulo.sello && <span className="sello-merch" aria-hidden="true" />}
    </div>
  );
}
