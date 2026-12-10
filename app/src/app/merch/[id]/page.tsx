import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articulos } from "@/data/merch";
import { FichaMerch } from "@/screens/detalle-merch/FichaMerch";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() { return articulos.map(({ id }) => ({ id })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const articulo = articulos.find(item => item.id === id);
  return articulo ? { title: articulo.nombre, description: articulo.detalle } : {};
}

export default async function PaginaArticulo({ params }: Props) {
  const { id } = await params;
  const articulo = articulos.find(item => item.id === id);
  if (!articulo) notFound();
  return <FichaMerch articulo={articulo} />;
}
