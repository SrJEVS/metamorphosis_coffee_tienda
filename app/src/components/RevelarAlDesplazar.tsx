"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function RevelarAlDesplazar() {
  const ruta = usePathname();
  const vistos = useRef(new Set<string>());

  useEffect(() => {
    const preferencia = matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window)) return;

    const titulos = document.querySelectorAll<HTMLElement>("#contenido [data-revelar]");
    const clave = (titulo: Element) => `${ruta}:${titulo.getAttribute("data-revelar")}`;
    const animaciones = new Set<Animation>();
    const observador = new IntersectionObserver(entradas => {
      for (const { target, isIntersecting } of entradas) {
        if (!isIntersecting || preferencia.matches) continue;
        observador.unobserve(target);
        vistos.current.add(clave(target));
        const animacion = target.animate(
          [{ opacity: .55, translate: "0 12px" }, { opacity: 1, translate: "0 0" }],
          { duration: 440, easing: "cubic-bezier(.22, 1, .36, 1)" },
        );
        animaciones.add(animacion);
        animacion.onfinish = () => { animaciones.delete(animacion); };
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    function observar() {
      observador.disconnect();
      animaciones.forEach(animacion => animacion.cancel());
      animaciones.clear();
      for (const titulo of titulos) {
        if (titulo.getBoundingClientRect().top < innerHeight) vistos.current.add(clave(titulo));
        if (!preferencia.matches && !vistos.current.has(clave(titulo))) observador.observe(titulo);
      }
    }

    observar();
    preferencia.addEventListener("change", observar);
    return () => {
      observador.disconnect();
      animaciones.forEach(animacion => animacion.cancel());
      preferencia.removeEventListener("change", observar);
    };
  }, [ruta]);

  return null;
}
