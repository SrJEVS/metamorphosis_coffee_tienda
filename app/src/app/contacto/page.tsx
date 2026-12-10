import type { Metadata } from "next";
import { Contacto } from "@/screens/contacto/Contacto";

export const metadata: Metadata = { title: "Contacto", description: "Consultas sobre café, pedidos, entregas en Costa Rica y formas de pago." };

export default function PaginaContacto() { return <Contacto />; }
