"use client";

import { useSyncExternalStore } from "react";
import { Icono } from "./Icono";
import { claveTema, consultaTema, resolverTema } from "@/services/tema";

const eventoTema = "metamorphosis:tema";

function leerPreferencia() {
  try {
    return window.localStorage.getItem(claveTema);
  } catch {
    return null;
  }
}

function leerTema() {
  return document.documentElement.dataset.tema === "oscuro";
}

function suscribirTema(avisar: () => void) {
  const sistema = window.matchMedia(consultaTema);

  function actualizar(evento: MediaQueryListEvent | StorageEvent) {
    if ("key" in evento && evento.key !== null && evento.key !== claveTema) return;
    const temaActual = leerPreferencia();
    if ("matches" in evento && (temaActual || document.documentElement.dataset.temaManual)) return;
    if ("key" in evento) delete document.documentElement.dataset.temaManual;
    document.documentElement.dataset.tema = resolverTema(temaActual, sistema.matches);
    avisar();
  }

  sistema.addEventListener("change", actualizar);
  window.addEventListener("storage", actualizar);
  window.addEventListener(eventoTema, avisar);
  return () => {
    sistema.removeEventListener("change", actualizar);
    window.removeEventListener("storage", actualizar);
    window.removeEventListener(eventoTema, avisar);
  };
}

export function SelectorTema() {
  const oscuro = useSyncExternalStore(suscribirTema, leerTema, () => false);

  function cambiarTema() {
    const elemento = document.documentElement;
    const tema = leerTema() ? "claro" : "oscuro";
    elemento.dataset.tema = tema;
    // Guardamos la elección para la próxima visita.
    try {
      window.localStorage.setItem(claveTema, tema);
    } catch {
      elemento.dataset.temaManual = "true";
    }
    window.dispatchEvent(new Event(eventoTema));
  }

  return (
    <button type="button" className="boton-icono selector-tema" aria-label="Modo oscuro" aria-pressed={oscuro} onClick={cambiarTema}>
      <span className="icono-luna"><Icono nombre="luna" /></span>
      <span className="icono-sol"><Icono nombre="sol" /></span>
    </button>
  );
}
