"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function RevelarAlDesplazar() {
  const ruta = usePathname();
  const vistos = useRef(new Set<string>());

  useEffect(() => {
    const preferencia = matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || typeof Element.prototype.animate !== "function") return;

    const bloques = document.querySelectorAll<HTMLElement>("[data-revelar]");
    const clave = (bloque: Element) => `${ruta}:${bloque.getAttribute("data-revelar")}`;
    const animaciones = new Map<Element, Animation>();
    const observador = new IntersectionObserver(entradas => {
      for (const { target, isIntersecting } of entradas) {
        if (!isIntersecting || preferencia.matches || vistos.current.has(clave(target))) continue;
        observador.unobserve(target);
        vistos.current.add(clave(target));
        if (target.matches(":focus-within")) continue;
        const animacion = target.animate(
          [{ opacity: .3 }, { opacity: 1 }],
          { duration: 800, easing: "cubic-bezier(.22, .61, .36, 1)" },
        );
        animaciones.set(target, animacion);
        animacion.onfinish = () => { animaciones.delete(target); };
      }
    });

    function mostrarAlInteractuar(evento: Event) {
      if (!(evento.target instanceof Element)) return;
      const bloque = evento.target.closest("[data-revelar]");
      if (!bloque) return;
      animaciones.get(bloque)?.cancel();
      animaciones.delete(bloque);
      vistos.current.add(clave(bloque));
      observador.unobserve(bloque);
    }

    function observar() {
      observador.disconnect();
      animaciones.forEach(animacion => animacion.cancel());
      animaciones.clear();
      for (const bloque of bloques) {
        const { top, height } = bloque.getBoundingClientRect();
        if (height > 0 && top < innerHeight) vistos.current.add(clave(bloque));
        if (!preferencia.matches && !vistos.current.has(clave(bloque))) observador.observe(bloque);
      }
    }

    observar();
    document.addEventListener("focusin", mostrarAlInteractuar, true);
    document.addEventListener("pointerdown", mostrarAlInteractuar, true);
    preferencia.addEventListener("change", observar);
    return () => {
      observador.disconnect();
      animaciones.forEach(animacion => animacion.cancel());
      document.removeEventListener("focusin", mostrarAlInteractuar, true);
      document.removeEventListener("pointerdown", mostrarAlInteractuar, true);
      preferencia.removeEventListener("change", observar);
    };
  }, [ruta]);

  return null;
}
