"use client";

import { useState } from "react";
import { EmpaqueCafe } from "./EmpaqueCafe";
import { pesoCafe, type Cafe } from "@/data/cafes";

export function GaleriaCafe({ cafe }: { cafe: Cafe }) {
  const [reverso, setReverso] = useState(false);
  return (
    <div>
      <div className="foto-producto galeria-cafe">
        {reverso ? (
          <div className="reverso-empaque">
            <strong>{cafe.nombre}</strong>
            <dl><dt>Variedad</dt><dd>{cafe.variedad}</dd><dt>Proceso</dt><dd>{cafe.proceso}</dd><dt>Región</dt><dd>{cafe.region}</dd></dl>
            <p>{pesoCafe}</p>
          </div>
        ) : <EmpaqueCafe cafe={cafe} />}
      </div>
      <div className="grupo-opciones galeria-controles" aria-label="Vista de la bolsa">
        <button className="boton-secundario" type="button" aria-pressed={!reverso} onClick={() => setReverso(false)}>Frente</button>
        <button className="boton-secundario" type="button" aria-pressed={reverso} onClick={() => setReverso(true)}>Reverso</button>
      </div>
    </div>
  );
}
