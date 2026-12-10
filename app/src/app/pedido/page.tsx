import type { Metadata } from "next";
import { Pedido } from "@/screens/pedido/Pedido";

export const metadata: Metadata = { title: "Tu pedido", robots: { index: false, follow: true } };

export default function PaginaPedido() {
  return <Pedido telefono={process.env.WHATSAPP_NUMERO ?? ""} />;
}
