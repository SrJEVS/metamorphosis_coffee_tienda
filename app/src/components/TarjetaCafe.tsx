import Link from "next/link";
import { EmpaqueCafe } from "./EmpaqueCafe";
import { pesoCafe, type Cafe } from "@/data/cafes";
import { colones } from "@/services/precios";

export function TarjetaCafe({ cafe, accion }: { cafe: Cafe; accion?: React.ReactNode }) {
  const ruta = `/cafes/${cafe.id}`;
  return (
    <article className="tarjeta-producto">
      <Link href={ruta} aria-label={`Ver ficha de ${cafe.nombre}`} className="foto-producto">
        <EmpaqueCafe cafe={cafe} />
      </Link>
      <div className="tarjeta-cuerpo">
        <div className="etiquetas">
          <span className={`etiqueta ${cafe.linea === "Premium" ? "etiqueta-premium" : ""}`}>{cafe.linea}</span>
          {cafe.limitado && <span className="texto-premium">Lote limitado</span>}
        </div>
        <h3><Link href={ruta}>{cafe.nombre}</Link></h3>
        <p>{cafe.notas.join(", ")}</p>
        <div className="tarjeta-precio"><span>{pesoCafe}</span><strong className="precio">{colones(cafe.precio)}</strong></div>
        {accion ?? <Link className="boton-secundario" href={ruta}>Ver café</Link>}
      </div>
    </article>
  );
}
