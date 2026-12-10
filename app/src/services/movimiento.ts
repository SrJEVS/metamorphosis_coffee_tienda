export const consultaMovimientoReducido = "(prefers-reduced-motion: reduce)";

export async function cargarMovimiento() {
  const [{ gsap }, { CustomEase }] = await Promise.all([import("gsap"), import("gsap/CustomEase")]);
  gsap.registerPlugin(CustomEase);
  return {
    gsap,
    suave: CustomEase.create("metamorphosis-salida", ".22,1,.36,1"),
    oscilacion: CustomEase.create("metamorphosis-oscilacion", ".4,0,.2,1"),
  };
}
