import type { CSSProperties } from "react";
import type { Cafe } from "@/data/cafes";
import { pesoCafe } from "@/data/cafes";

export function EmpaqueCafe({ cafe, miniatura = false }: { cafe: Cafe; miniatura?: boolean }) {
  return (
    <div className="empaque" role={miniatura ? undefined : "img"} aria-hidden={miniatura || undefined} aria-label={miniatura ? undefined : `Bolsa marfil de ${cafe.nombre}, ${pesoCafe}`} style={{ "--acento-lote": cafe.acento } as CSSProperties}>
      {/* La foto puede reemplazarse por una imagen final de cada lote. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cafe.foto ?? "/images/productos/bolsa-marfil.jpg"} width="780" height="780" alt="" loading="lazy" decoding="async" />
      {!cafe.foto && (
        <div className="empaque-etiqueta" aria-hidden="true">
          <span className="empaque-sello" />
          <strong>{cafe.nombre}</strong>
          <span className="empaque-notas">{cafe.notas.join(" · ")}</span>
          <span className="empaque-linea">{cafe.linea} <span>{pesoCafe}</span></span>
        </div>
      )}
    </div>
  );
}
