"use client";

import { useSyncExternalStore } from "react";
import { agregarLinea, cambiarCantidad, leerCarrito, type LineaCarrito, type Seleccion } from "./carrito";

const claveCarrito = "metamorphosis:carrito:v1";
const eventoCambio = "metamorphosis:carrito";
const vacio: readonly LineaCarrito[] = [];
let guardadoAnterior: string | null | undefined;
let lineas: readonly LineaCarrito[] = vacio;

function consultar() {
  try {
    const guardado = window.localStorage.getItem(claveCarrito);
    if (guardado !== guardadoAnterior) {
      guardadoAnterior = guardado;
      lineas = guardado ? leerCarrito(guardado) : vacio;
    }
  } catch {
    // Si el navegador bloquea el almacenamiento, usamos el carrito de esta pestaña.
  }
  return lineas;
}

function guardar(nuevas: LineaCarrito[]) {
  lineas = nuevas;
  try {
    guardadoAnterior = JSON.stringify(nuevas);
    window.localStorage.setItem(claveCarrito, guardadoAnterior);
  } catch {
    try { guardadoAnterior = window.localStorage.getItem(claveCarrito); } catch {}
  }
  window.dispatchEvent(new Event(eventoCambio));
}

function suscribir(avisar: () => void) {
  function cambioExterno(evento: StorageEvent) {
    if (evento.key === claveCarrito || evento.key === null) avisar();
  }
  window.addEventListener("storage", cambioExterno);
  window.addEventListener(eventoCambio, avisar);
  return () => {
    window.removeEventListener("storage", cambioExterno);
    window.removeEventListener(eventoCambio, avisar);
  };
}

export function useCarrito() {
  return useSyncExternalStore(suscribir, consultar, () => vacio);
}

export function agregarAlCarrito(seleccion: Seleccion) {
  guardar(agregarLinea(consultar(), seleccion));
  window.dispatchEvent(new Event("metamorphosis:producto-agregado"));
}

export function actualizarCantidad(clave: string, cantidad: number) {
  guardar(cambiarCantidad(consultar(), clave, cantidad));
}
