import type { MouseEvent } from "react";

export function cerrarAlClickFuera(evento: MouseEvent<HTMLDialogElement>) {
  const dialogo = evento.currentTarget;
  if ("closedBy" in dialogo || evento.target !== dialogo) return;

  const { left, top, right, bottom } = dialogo.getBoundingClientRect();
  if (evento.clientX < left || evento.clientX >= right || evento.clientY < top || evento.clientY >= bottom) {
    dialogo.close();
  }
}
