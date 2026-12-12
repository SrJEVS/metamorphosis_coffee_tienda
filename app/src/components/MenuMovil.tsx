"use client";

import { useRef } from "react";
import { cerrarAlClickFuera } from "@/services/dialogo";
import { Icono } from "./Icono";
import { Marca } from "./Marca";
import { Navegacion } from "./Navegacion";

export function MenuMovil() {
  const dialogo = useRef<HTMLDialogElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  return (
    <div className="menu-movil">
      <button ref={boton} type="button" className="boton-icono" aria-haspopup="dialog" aria-controls="menu-principal" aria-label="Abrir menú" onClick={() => dialogo.current?.showModal()}>
        <Icono nombre="menu" />
      </button>
      <dialog id="menu-principal" className="panel-lateral panel-descartable" closedby="any" aria-label="Menú principal" ref={dialogo} onClick={cerrarAlClickFuera} onClose={() => boton.current?.focus()}>
        <div className="panel-encabezado">
          <Marca />
          <button type="button" className="boton-icono" aria-label="Cerrar menú" onClick={() => dialogo.current?.close()}>
            <Icono nombre="cerrar" />
          </button>
        </div>
        <nav aria-label="Navegación móvil">
          <Navegacion alNavegar={() => dialogo.current?.close()} />
        </nav>
      </dialog>
    </div>
  );
}
