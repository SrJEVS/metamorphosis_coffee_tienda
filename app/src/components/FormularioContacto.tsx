"use client";

import { useState, type FormEvent } from "react";

export function FormularioContacto({ correo }: { correo: string }) {
  const [estado, setEstado] = useState("");
  const [borrador, setBorrador] = useState("");
  const [enlace, setEnlace] = useState("");

  function preparar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const nombre = String(datos.get("nombre") ?? "").trim();
    const email = String(datos.get("correo") ?? "").trim();
    const mensaje = String(datos.get("mensaje") ?? "").trim();
    if (!nombre || !email || !mensaje) {
      setEstado("Completá el nombre, el correo y el mensaje.");
      return;
    }
    const texto = `Nombre: ${nombre}\nCorreo: ${email}\n\n${mensaje}`;
    setBorrador(texto);
    if (correo) {
      const asunto = encodeURIComponent("Consulta para Metamorphosis Specialty Coffee");
      setEnlace(`mailto:${correo}?subject=${asunto}&body=${encodeURIComponent(texto)}`);
      setEstado("Mensaje preparado. Abrí tu correo para enviarlo.");
    } else {
      setEstado("El correo oficial está pendiente. Podés copiar el mensaje.");
    }
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(borrador);
      setEstado("Mensaje copiado.");
    } catch {
      setEstado("Podés seleccionar y copiar el mensaje en el cuadro.");
    }
  }

  return (
    <form className="formulario" onSubmit={preparar}>
      <h2>Escribinos</h2>
      <label className="campo">Nombre<input type="text" name="nombre" placeholder="Tu nombre" autoComplete="name" required maxLength={100} /></label>
      <label className="campo">Correo electrónico<input type="email" name="correo" placeholder="Tu correo" autoComplete="email" required maxLength={150} /></label>
      <label className="campo">Mensaje<textarea name="mensaje" placeholder="¿En qué podemos ayudarte?" required rows={5} maxLength={1500} /></label>
      <div><button type="submit" className="boton">Preparar mensaje</button></div>
      <p role="status">{estado}</p>
      {enlace && <a className="boton-secundario" href={enlace}>Abrir correo</a>}
      {borrador && !enlace && (
        <>
          <label className="campo">Mensaje preparado<textarea readOnly value={borrador} rows={5} onFocus={evento => evento.currentTarget.select()} /></label>
          <button type="button" className="boton-secundario" onClick={copiar}>Copiar mensaje</button>
        </>
      )}
    </form>
  );
}
