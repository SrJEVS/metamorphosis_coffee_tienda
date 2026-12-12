"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icono } from "@/components/Icono";
import { LineaPedido } from "@/components/LineaPedido";
import { useCarrito } from "@/services/carrito-local";
import { subtotal } from "@/services/carrito";
import { cerrarAlClickFuera } from "@/services/dialogo";
import { colones } from "@/services/precios";

export function Carrito() {
  const lineas = useCarrito();
  const cantidad = lineas.reduce((total, linea) => total + linea.cantidad, 0);
  const dialogo = useRef<HTMLDialogElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const vuelta = useRef<HTMLElement | null>(null);
  const [agregado, setAgregado] = useState(0);

  useEffect(() => {
    function abrirAlAgregar() {
      if (dialogo.current?.open) return;
      vuelta.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setAgregado(anterior => anterior + 1);
      dialogo.current?.showModal();
    }
    window.addEventListener("metamorphosis:producto-agregado", abrirAlAgregar);
    return () => window.removeEventListener("metamorphosis:producto-agregado", abrirAlAgregar);
  }, []);

  function cerrar() { dialogo.current?.close(); }

  return (
    <>
      <button ref={boton} type="button" className="boton-icono boton-carrito" aria-label={`Ver carrito, ${cantidad} productos`} aria-haspopup="dialog" aria-controls="carrito-tienda" onClick={() => dialogo.current?.showModal()}>
        <Icono nombre="bolsa" /><span aria-hidden="true">{cantidad}</span>
      </button>
      <dialog id="carrito-tienda" ref={dialogo} className="panel-lateral panel-descartable carrito-panel" closedby="any" aria-labelledby="carrito-titulo" onClick={cerrarAlClickFuera} onClose={() => {
        setAgregado(0);
        (vuelta.current?.isConnected ? vuelta.current : boton.current)?.focus();
        vuelta.current = null;
      }}>
        <div className="carrito-contenido">
          <div className="panel-encabezado"><h2 id="carrito-titulo">Tu carrito</h2><button className="boton-icono" type="button" aria-label="Cerrar carrito" onClick={cerrar}><Icono nombre="cerrar" /></button></div>
          {cantidad ? (
            <>
              <div className="carrito-lineas">
                <ul>{lineas.map(linea => <LineaPedido key={linea.clave} linea={linea} editable />)}</ul>
                <div role="status">{agregado > 0 && <p className="mensaje-exito">Agregado al carrito</p>}</div>
              </div>
              <div className="carrito-total">
                <p><strong>Subtotal</strong><strong className="precio">{colones(subtotal(lineas))}</strong></p>
                <p>Envíos dentro de Costa Rica. Pagá por SINPE Móvil, transferencia o efectivo.</p>
                <Link className="boton" href="/pedido" onClick={cerrar}>Revisar pedido <Icono nombre="flecha" /></Link>
                <button className="boton-secundario" type="button" onClick={cerrar}>Seguir comprando</button>
              </div>
            </>
          ) : <div className="aviso"><p>Tu carrito está vacío</p><Link href="/cafes" className="boton" onClick={cerrar}>Explorar cafés</Link></div>}
        </div>
      </dialog>
    </>
  );
}
