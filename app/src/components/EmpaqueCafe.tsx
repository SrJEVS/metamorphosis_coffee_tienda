import { rutaPublica } from "@/services/ruta-publica";
import type { CSSProperties } from "react";
import type { Cafe } from "@/data/cafes";
import { pesoCafe } from "@/data/cafes";

export function EmpaqueCafe({ cafe, miniatura = false, reverso = false }: {
  cafe: Cafe;
  miniatura?: boolean;
  reverso?: boolean;
}) {
  const foto = reverso ? cafe.fotoReverso : cafe.foto;
  const vista = reverso ? "Reverso de la bolsa" : "Bolsa marfil";

  return (
    <div className="empaque" role={miniatura ? undefined : "img"} aria-hidden={miniatura || undefined} aria-label={miniatura ? undefined : `${vista} de ${cafe.nombre}, ${pesoCafe}`} style={{ "--acento-lote": cafe.acento } as CSSProperties}>
      {/* Una foto final del lote reemplaza el mockup de esa vista. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={rutaPublica(foto ?? "/images/productos/bolsa-marfil.jpg")} width="780" height="780" alt="" loading="lazy" decoding="async" />
      {!foto && (
        <div className="empaque-etiqueta" aria-hidden="true">
          {!reverso && <span className="empaque-sello" />}
          <strong>{cafe.nombre}</strong>
          <span className="empaque-notas">{reverso ? `${cafe.variedad} · ${cafe.proceso} · ${cafe.region}` : cafe.notas.join(" · ")}</span>
          <span className="empaque-linea">{cafe.linea} <span>{pesoCafe}</span></span>
        </div>
      )}
    </div>
  );
}
