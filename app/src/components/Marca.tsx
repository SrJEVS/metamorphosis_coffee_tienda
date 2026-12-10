import Link from "next/link";
import { sitio } from "@/data/sitio";

export function Marca() {
  return (
    <Link className="marca" href="/" aria-label={`${sitio.nombre}, Inicio`}>
      <span className="marca-imagen" aria-hidden="true" />
    </Link>
  );
}
