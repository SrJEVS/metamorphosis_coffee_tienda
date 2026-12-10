import "server-only";
import { enlaceWhatsApp } from "./carrito";

function correoValido(valor: string) {
  return /^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(valor) ? valor : "";
}

function instagramValido(valor: string) {
  try {
    const url = new URL(valor);
    return url.protocol === "https:" && (url.hostname === "www.instagram.com" || url.hostname === "instagram.com") && !url.username && !url.password
      ? url.href
      : "";
  } catch {
    return "";
  }
}

export function datosContacto() {
  if (process.env.GITHUB_PAGES_EXPORT === "1") {
    return { telefono: "", whatsapp: null, correo: "", instagram: "" };
  }
  const telefono = process.env.WHATSAPP_NUMERO?.trim() ?? "";
  return {
    telefono,
    whatsapp: enlaceWhatsApp(telefono, "Hola, Metamorphosis Specialty Coffee. Quisiera hacerles una consulta."),
    correo: correoValido(process.env.CONTACTO_CORREO?.trim() ?? ""),
    instagram: instagramValido(process.env.INSTAGRAM_URL?.trim() ?? ""),
  };
}
