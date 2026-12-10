export const claveTema = "metamorphosis:tema";
export const consultaTema = "(prefers-color-scheme: dark)";

export type Tema = "claro" | "oscuro";

export function resolverTema(valor: string | null, sistemaOscuro: boolean): Tema {
  if (valor === "claro" || valor === "oscuro") return valor;
  return sistemaOscuro ? "oscuro" : "claro";
}

// Aplicamos el tema guardado antes de pintar la página.
export const iniciarTema = `(() => {
  let valor = null;
  try { valor = localStorage.getItem(${JSON.stringify(claveTema)}); } catch {}
  document.documentElement.dataset.tema = (${resolverTema.toString()})(valor, matchMedia(${JSON.stringify(consultaTema)}).matches);
})();`;
