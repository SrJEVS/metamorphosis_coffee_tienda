import "server-only";
import { enlaceWhatsApp } from "./carrito";

function correoValido(valor: string) {
  return /^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(valor) ? valor : "";
}

function redValida(valor: string, dominio: string) {
  try {
    const url = new URL(valor);
    return url.protocol === "https:" && (url.hostname === dominio || url.hostname === `www.${dominio}`)
      && url.pathname !== "/" && !url.username && !url.password
      ? url.href
      : "";
  } catch {
    return "";
  }
}

export function redesSociales() {
  return {
    facebook: redValida(process.env.FACEBOOK_URL?.trim() ?? "", "facebook.com"),
    instagram: redValida(process.env.INSTAGRAM_URL?.trim() ?? "", "instagram.com"),
  };
}

export function datosContacto() {
  if (process.env.GITHUB_PAGES_EXPORT === "1") {
    return { telefono: "", whatsapp: null, correo: "", instagram: redesSociales().instagram };
  }
  const telefono = process.env.WHATSAPP_NUMERO?.trim() ?? "";
  return {
    telefono,
    whatsapp: enlaceWhatsApp(telefono, "Hola, Metamorphosis Specialty Coffee. Quisiera hacerles una consulta."),
    correo: correoValido(process.env.CONTACTO_CORREO?.trim() ?? ""),
    instagram: redesSociales().instagram,
  };
}
