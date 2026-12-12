import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/baskervville/latin-400.css";
import "@fontsource/baskervville/latin-400-italic.css";
import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-600.css";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/tienda.css";
import "@/styles/compra.css";
import "@/styles/merch.css";
import "@/styles/historia.css";
import "@/styles/movimiento.css";
import { RevelarAlDesplazar } from "@/components/RevelarAlDesplazar";
import { Cabecera } from "@/components/Cabecera";
import { Pie } from "@/components/Pie";
import { sitio } from "@/data/sitio";
import { iniciarTema } from "@/services/tema";

export const metadata: Metadata = {
  title: { default: sitio.nombre, template: `%s | ${sitio.nombre}` },
  description: sitio.descripcion,
  openGraph: {
    title: sitio.nombre,
    description: sitio.descripcion,
    locale: "es_CR",
    type: "website",
  },
};

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang={sitio.idioma} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: iniciarTema }} /></head>
      <body>
        <a className="saltar" href="#contenido">Saltar al contenido</a>
        <Cabecera />
        <RevelarAlDesplazar />
        <main id="contenido" tabIndex={-1}>{children}</main>
        <Pie />
      </body>
    </html>
  );
}
