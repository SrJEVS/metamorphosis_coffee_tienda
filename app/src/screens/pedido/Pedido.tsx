"use client";

import Link from "next/link";
import { useState } from "react";
import { Icono } from "@/components/Icono";
import { LineaPedido } from "@/components/LineaPedido";
import { enlaceWhatsApp, formasPago, mensajePedido, subtotal } from "@/services/carrito";
import { useCarrito } from "@/services/carrito-local";
import { colones } from "@/services/precios";

export function Pedido({ telefono }: { telefono: string }) {
  const lineas = useCarrito();
  const [pago, setPago] = useState("");
  const [estado, setEstado] = useState<"copiado" | "error" | "abierto" | "">("");
  const mensaje = mensajePedido(lineas, pago);
  const enlace = enlaceWhatsApp(telefono, mensaje);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje);
      setEstado("copiado");
    } catch {
      setEstado("error");
    }
  }

  return (
    <section className="seccion contenedor">
      <h1 className="titulo-pagina">Tu pedido</h1>
      <p>Revisá los detalles antes de abrir WhatsApp.</p>
      {lineas.length ? (
        <div className="detalle-columnas pedido-columnas">
          <section className="resumen-pedido" aria-labelledby="resumen-titulo" data-revelar="resumen-pedido">
            <h2 id="resumen-titulo">Resumen</h2>
            <ul>{lineas.map(linea => <LineaPedido key={linea.clave} linea={linea} />)}</ul>
            <p><strong>Subtotal</strong><strong className="precio">{colones(subtotal(lineas))}</strong></p>
          </section>
          <section className="entrega-pedido" aria-labelledby="entrega-titulo" data-revelar="entrega-pedido">
            <h2 id="entrega-titulo">Entrega y pago</h2>
            <p>Envíos solo dentro de Costa Rica. Coordiná el costo de envío y el pago por WhatsApp.</p>
            <fieldset>
              <legend>Método de pago</legend>
              <div className="grupo-opciones">
                {formasPago.map(forma => <label className="opcion" key={forma}><input type="radio" name="pago" checked={pago === forma} onChange={() => setPago(forma)} />{forma}</label>)}
              </div>
            </fieldset>
            {enlace
              ? <a className="boton" href={enlace} target="_blank" rel="noopener noreferrer" onClick={() => setEstado("abierto")}>Enviar pedido por WhatsApp <Icono nombre="flecha" /></a>
              : <p className="aviso">El número de WhatsApp está pendiente. Podés copiar el pedido para revisarlo.</p>}
            <button type="button" className="boton-secundario" onClick={copiar}>Copiar pedido</button>
            <div role="status">
              {estado === "copiado" && <p className="mensaje-exito">Pedido copiado.</p>}
              {estado === "abierto" && <p className="mensaje-exito">Revisá WhatsApp y enviá el mensaje desde la conversación.</p>}
              {estado === "error" && <label className="campo">Copiá el resumen manualmente<textarea rows={8} readOnly value={mensaje} onFocus={evento => evento.currentTarget.select()} /></label>}
            </div>
            <Link href="/cafes">Volver a Cafés</Link>
          </section>
        </div>
      ) : <div className="aviso"><p>Tu carrito está vacío.</p><Link href="/cafes" className="boton">Explorar cafés</Link></div>}
    </section>
  );
}
