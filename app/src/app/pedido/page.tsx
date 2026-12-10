import type { Metadata } from "next";
import { datosContacto } from "@/services/contacto";
import { Pedido } from "@/screens/pedido/Pedido";

export const metadata: Metadata = { title: "Tu pedido", robots: { index: false, follow: true } };

export default function PaginaPedido() {
  return <Pedido telefono={datosContacto().telefono} />;
}
