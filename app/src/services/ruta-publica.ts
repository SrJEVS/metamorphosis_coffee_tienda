// Next.js agrega la ruta base a los enlaces, pero las fotos conservan su ruta original.
export function rutaPublica(recurso: string) {
  return `${process.env.NEXT_PUBLIC_RUTA_BASE ?? ""}${recurso}`;
}
