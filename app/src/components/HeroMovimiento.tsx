"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { gsap as MotorGsap } from "gsap";
import { cargarMovimiento, consultaMovimientoReducido } from "@/services/movimiento";

const clavePausa = "metamorphosis:hero-pausado";

export function HeroMovimiento({ children, pie }: { children: ReactNode; pie: string }) {
  const foto = useRef<HTMLDivElement>(null);
  const bucle = useRef<ReturnType<typeof MotorGsap.to> | null>(null);
  const enVista = useRef(false);
  const pausa = useRef(false);
  const [pausado, setPausado] = useState(false);

  function actualizarBucle() {
    bucle.current?.paused(pausa.current || !enVista.current || document.hidden);
  }

  useEffect(() => {
    const marco = foto.current;
    if (!marco) return;
    try { pausa.current = localStorage.getItem(clavePausa) === "sí"; } catch {}
    setPausado(pausa.current);
    let liberado = false;
    let medios: ReturnType<typeof MotorGsap.matchMedia> | undefined;

    const observador = new IntersectionObserver(([entrada]) => {
      enVista.current = entrada.isIntersecting;
      actualizarBucle();
    });
    observador.observe(marco);
    document.addEventListener("visibilitychange", actualizarBucle);

    void cargarMovimiento().then(({ gsap, suave, oscilacion }) => {
      if (liberado) return;
      medios = gsap.matchMedia();
      medios.add({ movimiento: "(prefers-reduced-motion: no-preference)", movil: "(max-width: 1023px)" }, contexto => {
        if (!contexto.conditions?.movimiento) return;
        const imagen = marco.querySelector("img");
        if (!imagen) return;
        const movil = contexto.conditions.movil;
        gsap.fromTo(marco, { clipPath: movil ? "inset(0 6% 0 0)" : "inset(0 12% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: movil ? .36 : .52, ease: suave, clearProps: "clipPath" });
        bucle.current = gsap.fromTo(imagen, { scale: 1.035, x: 0 }, {
          x: movil ? 4 : 6,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: oscilacion,
          paused: true,
        });
        actualizarBucle();
        return () => { bucle.current = null; };
      });
    }).catch(() => {
      // La foto fija sigue visible si el módulo de animación no carga.
    });

    return () => {
      liberado = true;
      observador.disconnect();
      document.removeEventListener("visibilitychange", actualizarBucle);
      medios?.revert();
    };
  }, []);

  function alternar() {
    if (matchMedia(consultaMovimientoReducido).matches) return;
    pausa.current = !pausa.current;
    setPausado(pausa.current);
    actualizarBucle();
    try { localStorage.setItem(clavePausa, pausa.current ? "sí" : "no"); } catch {}
  }

  return (
    <figure className="hero-foto">
      <div className="hero-encuadre" ref={foto}>{children}</div>
      <figcaption>
        {pie}
        <button type="button" className="boton-icono control-movimiento" aria-label={pausado ? "Reanudar la animación" : "Pausar la animación"} onClick={alternar}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            {pausado ? <path d="M8 5v14l12-7z" /> : <path d="M7 5h4v14H7zm6 0h4v14h-4z" />}
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
