import type { Metadata } from "next";
import { Merch } from "@/screens/merch/Merch";

export const metadata: Metadata = { title: "Merch", description: "Camisetas, totes, medias y gorras de Metamorphosis Specialty Coffee." };

export default function PaginaMerch() { return <Merch />; }
