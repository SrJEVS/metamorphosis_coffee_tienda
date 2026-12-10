import type { Metadata } from "next";
import { Historia } from "@/screens/porque-metamorphosis/Historia";

export const metadata: Metadata = { title: "Porqué Metamorphosis", description: "Pagamos a los productores el precio que piden y damos visibilidad a las familias y personas de las fincas de café." };

export default function PaginaHistoria() { return <Historia />; }
