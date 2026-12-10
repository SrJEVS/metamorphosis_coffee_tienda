"use client";

import { rutaPublica } from "@/services/ruta-publica";

import Image from "next/image";
import { EmpaqueCafe } from "./EmpaqueCafe";
import { cafes } from "@/data/cafes";
import { cantidadMaxima, describirLinea, type LineaCarrito } from "@/services/carrito";
import { actualizarCantidad } from "@/services/carrito-local";
import { colones } from "@/services/precios";

export function LineaPedido({ linea, editable = false }: { linea: LineaCarrito; editable?: boolean }) {
  const cafe = linea.tipo === "cafe" ? cafes.find(item => item.id === linea.producto) : undefined;
  return (
    <li className="linea-pedido">
      <div className="linea-foto">
        {cafe && <EmpaqueCafe cafe={cafe} miniatura />}
        {linea.tipo === "merch" && <Image width={80} height={80} src={rutaPublica(linea.foto)} alt="" unoptimized />}
      </div>
      <div>
        <strong>{linea.nombre}</strong>
        <p>{describirLinea(linea)}</p>
        {editable ? (
          <>
            <div className="cantidad" aria-label={`Cantidad de ${linea.nombre}`}>
              <button type="button" className="boton-icono" aria-label={`Restar una unidad de ${linea.nombre}`} disabled={linea.cantidad === 1} onClick={() => actualizarCantidad(linea.clave, linea.cantidad - 1)}>−</button>
              <span aria-live="polite">{linea.cantidad}</span>
              <button type="button" className="boton-icono" aria-label={`Sumar una unidad de ${linea.nombre}`} disabled={linea.cantidad === cantidadMaxima} onClick={() => actualizarCantidad(linea.clave, linea.cantidad + 1)}>+</button>
            </div>
            <button type="button" className="boton-texto" onClick={() => actualizarCantidad(linea.clave, 0)}>Quitar<span className="solo-lectores"> {linea.nombre}</span></button>
          </>
        ) : <span>Cantidad: {linea.cantidad}</span>}
      </div>
      <strong>{colones(linea.precio * linea.cantidad)}</strong>
    </li>
  );
}
