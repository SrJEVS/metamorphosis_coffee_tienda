"use client";

import { useEffect, useRef } from "react";
import type { gsap as MotorGsap } from "gsap";
import { cargarMovimiento, consultaMovimientoReducido } from "@/services/movimiento";

export function SelloMovimiento() {
  const sello = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const elemento = sello.current;
    const reducido = matchMedia(consultaMovimientoReducido);
    if (!elemento || reducido.matches) return;
    let liberado = false;
    let contexto: ReturnType<typeof MotorGsap.context> | undefined;
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;
      observador.disconnect();
      void cargarMovimiento().then(({ gsap, suave }) => {
        if (liberado || reducido.matches) return;
        contexto = gsap.context(() => {
          gsap.fromTo(elemento, { y: 6, opacity: .3 }, { y: 0, opacity: 1, duration: .36, ease: suave, clearProps: "transform,opacity" });
        }, elemento);
      }).catch(() => {});
    }, { threshold: .2 });
    const cambiarPreferencia = () => { if (reducido.matches) contexto?.revert(); };
    reducido.addEventListener("change", cambiarPreferencia);
    observador.observe(elemento);

    return () => {
      liberado = true;
      observador.disconnect();
      reducido.removeEventListener("change", cambiarPreferencia);
      contexto?.revert();
    };
  }, []);

  return <span ref={sello} className="imagen-sello" aria-hidden="true" />;
}
