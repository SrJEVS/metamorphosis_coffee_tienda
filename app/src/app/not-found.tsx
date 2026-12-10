import Link from "next/link";

export default function NoEncontrado() {
  return (
    <section className="contenedor seccion">
      <h1>Página no encontrada</h1>
      <Link className="boton" href="/">Volver al inicio</Link>
    </section>
  );
}
