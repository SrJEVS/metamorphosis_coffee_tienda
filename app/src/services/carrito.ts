import { frecuencias, pesoCafe, presentaciones } from "../data/cafes.ts";
import { colones } from "./precios.ts";

type Producto = { producto: string; nombre: string; precio: number };
export type SeleccionCafe = Producto & {
  tipo: "cafe";
  presentacion: (typeof presentaciones)[number];
  frecuencia: (typeof frecuencias)[number];
};
export type SeleccionMerch = Producto & { tipo: "merch"; talla: string; color: string; foto: string };
export type Seleccion = SeleccionCafe | SeleccionMerch;
export type LineaCarrito = Seleccion & { clave: string; cantidad: number };
export const cantidadMaxima = 99;

export const formasPago = ["SINPE Móvil", "Transferencia", "Efectivo"] as const;

function claveDe(seleccion: Seleccion) {
  const opciones = seleccion.tipo === "cafe"
    ? [seleccion.presentacion, seleccion.frecuencia]
    : [seleccion.talla, seleccion.color];
  return JSON.stringify([seleccion.tipo, seleccion.producto, ...opciones]);
}

export function agregarLinea(lineas: readonly LineaCarrito[], seleccion: Seleccion): LineaCarrito[] {
  const clave = claveDe(seleccion);
  const anterior = lineas.find(linea => linea.clave === clave);
  if (anterior) return lineas.map(linea => linea.clave === clave
    ? { ...seleccion, clave, cantidad: Math.min(cantidadMaxima, linea.cantidad + 1) }
    : linea);
  return [...lineas, { ...seleccion, clave, cantidad: 1 }];
}

export function cambiarCantidad(lineas: readonly LineaCarrito[], clave: string, cantidad: number): LineaCarrito[] {
  if (!Number.isInteger(cantidad)) return [...lineas];
  if (cantidad <= 0) return lineas.filter(linea => linea.clave !== clave);
  return lineas.map(linea => linea.clave === clave ? { ...linea, cantidad: Math.min(cantidad, cantidadMaxima) } : linea);
}

function esLinea(valor: unknown): valor is LineaCarrito {
  if (!valor || typeof valor !== "object") return false;
  const linea = valor as Partial<LineaCarrito>;
  const datosValidos = typeof linea.producto === "string" && /^[a-z0-9-]{1,100}$/.test(linea.producto)
    && typeof linea.nombre === "string" && linea.nombre.length > 0 && linea.nombre.length < 150
    && typeof linea.precio === "number" && Number.isSafeInteger(linea.precio) && linea.precio > 0 && linea.precio < 10000000
    && typeof linea.cantidad === "number" && Number.isInteger(linea.cantidad) && linea.cantidad >= 1 && linea.cantidad <= cantidadMaxima;
  if (!datosValidos) return false;
  if (linea.tipo === "cafe") {
    return presentaciones.includes(linea.presentacion as SeleccionCafe["presentacion"])
      && frecuencias.includes(linea.frecuencia as SeleccionCafe["frecuencia"])
      && linea.clave === claveDe(linea as SeleccionCafe);
  }
  return linea.tipo === "merch" && typeof linea.talla === "string" && linea.talla.length < 40
    && typeof linea.color === "string" && linea.color.length < 40
    && typeof linea.foto === "string" && /^\/images\/merch\/[a-z0-9-]+\.jpg$/.test(linea.foto)
    && linea.clave === claveDe(linea as SeleccionMerch);
}

export function leerCarrito(raw: string | null): LineaCarrito[] {
  if (!raw) return [];
  try {
    const valores: unknown = JSON.parse(raw);
    if (!Array.isArray(valores)) return [];
    const lineas = new Map<string, LineaCarrito>();
    for (const valor of valores) if (esLinea(valor)) lineas.set(valor.clave, valor);
    return [...lineas.values()];
  } catch {
    return [];
  }
}

export function describirLinea(linea: Seleccion) {
  return linea.tipo === "cafe"
    ? [pesoCafe, linea.presentacion, linea.frecuencia].join(" · ")
    : [linea.talla, linea.color].filter(Boolean).join(" · ");
}

export function subtotal(lineas: readonly LineaCarrito[]) {
  return lineas.reduce((total, linea) => total + linea.precio * linea.cantidad, 0);
}

export function mensajePedido(lineas: readonly LineaCarrito[], pago: string) {
  const productos = lineas.map(linea => {
    const detalle = describirLinea(linea);
    return `- ${linea.cantidad} × ${linea.nombre}${detalle ? ` (${detalle})` : ""} — ${colones(linea.precio * linea.cantidad)}`;
  });
  return [
    "Hola, Metamorphosis Specialty Coffee. Quisiera hacer este pedido:",
    "", ...productos, "",
    `Subtotal: ${colones(subtotal(lineas))}`,
    pago ? `Pago: ${pago}` : "Pago: por coordinar",
    "Entrega dentro de Costa Rica. Por favor confirmame el envío y el monto final.",
  ].join("\n");
}

export function enlaceWhatsApp(numero: string, mensaje: string) {
  const digitos = numero.replace(/[\s+()-]/g, "");
  if (!/^506\d{8}$/.test(digitos)) return null;
  return `https://wa.me/${digitos}?${new URLSearchParams({ text: mensaje })}`;
}
