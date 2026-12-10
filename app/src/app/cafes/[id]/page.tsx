import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cafes } from "@/data/cafes";
import { FichaCafe } from "@/screens/detalle-cafe/FichaCafe";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return cafes.map(cafe => ({ id: cafe.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const cafe = cafes.find(item => item.id === id);
  return cafe ? { title: cafe.nombre, description: `${cafe.linea} · ${cafe.notas.join(", ")} · Café de Costa Rica` } : {};
}

export default async function PaginaFichaCafe({ params }: Props) {
  const { id } = await params;
  const cafe = cafes.find(item => item.id === id);
  if (!cafe) notFound();
  return <FichaCafe cafe={cafe} />;
}
