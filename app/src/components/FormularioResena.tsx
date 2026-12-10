"use client";

import { useState, type FormEvent } from "react";

export function FormularioResena({ producto }: { producto: string }) {
  const [estado, setEstado] = useState("");

  function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const datos = new FormData(formulario);
    const nombre = String(datos.get("nombre") ?? "").trim();
    const texto = String(datos.get("texto") ?? "").trim();
    const estrellas = Number(datos.get("estrellas"));
    if (!nombre || !texto || estrellas < 1 || estrellas > 5) {
      setEstado("Completá tu nombre, la puntuación y la reseña.");
      return;
    }
    try {
      localStorage.setItem(`metamorphosis:resena:${producto}`, JSON.stringify({ nombre, texto, estrellas }));
      setEstado("Reseña guardada en este navegador. La publicación está pendiente.");
      formulario.reset();
    } catch {
      setEstado("No pudimos guardar la reseña. Podés volver a intentarlo.");
    }
  }

  return (
    <form className="formulario" onSubmit={guardar}>
      <h3>Dejá una reseña</h3>
      <label className="campo">Nombre<input name="nombre" required maxLength={80} autoComplete="given-name" /></label>
      <fieldset>
        <legend>Puntuación</legend>
        <div className="grupo-opciones">{[1, 2, 3, 4, 5].map(valor => <label key={valor} className="opcion"><input type="radio" name="estrellas" aria-label={`${valor} de 5 estrellas`} value={valor} required />{valor}</label>)}</div>
      </fieldset>
      <label className="campo">Reseña<textarea name="texto" rows={4} required maxLength={750} /></label>
      <button className="boton-secundario">Guardar reseña</button>
      <p role="status">{estado}</p>
    </form>
  );
}
