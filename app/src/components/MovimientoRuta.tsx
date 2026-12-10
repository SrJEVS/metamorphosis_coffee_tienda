"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { consultaMovimientoReducido } from "@/services/movimiento";

const salidaSuave = "cubic-bezier(.22, 1, .36, 1)";

export function MovimientoRuta() {
  const ruta = usePathname();
  const anterior = useRef(ruta);

  useEffect(() => {
    if (anterior.current === ruta) return;
    anterior.current = ruta;
    const reducido = matchMedia(consultaMovimientoReducido);
    if (reducido.matches) return;
    const contenido = document.getElementById("contenido");
    if (!contenido) return;
    const movil = matchMedia("(max-width: 1023px)").matches;
    const fundido = contenido.animate([{ opacity: .82 }, { opacity: 1 }], { duration: movil ? 140 : 90, easing: salidaSuave });
    const foto = movil ? undefined : contenido.querySelector<HTMLElement>(".foto-producto, .historia-intro img");
    const entrada = foto?.animate([{ clipPath: "inset(0 7% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { delay: 90, duration: 220, easing: salidaSuave });
    function cancelar() { fundido.cancel(); entrada?.cancel(); }
    reducido.addEventListener("change", cancelar);
    return () => { cancelar(); reducido.removeEventListener("change", cancelar); };
  }, [ruta]);

  return null;
}
