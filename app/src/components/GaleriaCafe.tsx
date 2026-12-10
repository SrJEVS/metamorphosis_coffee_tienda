"use client";

import { useState } from "react";
import { EmpaqueCafe } from "./EmpaqueCafe";
import type { Cafe } from "@/data/cafes";

export function GaleriaCafe({ cafe }: { cafe: Cafe }) {
  const [reverso, setReverso] = useState(false);
  return (
    <div>
      <div className="foto-producto galeria-cafe">
        <EmpaqueCafe cafe={cafe} reverso={reverso} />
      </div>
      <div className="grupo-opciones galeria-controles" aria-label="Vista de la bolsa">
        <button className="boton-secundario" type="button" aria-pressed={!reverso} onClick={() => setReverso(false)}>Frente</button>
        <button className="boton-secundario" type="button" aria-pressed={reverso} onClick={() => setReverso(true)}>Reverso</button>
      </div>
    </div>
  );
}
