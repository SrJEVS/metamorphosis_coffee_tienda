export type Articulo = {
  id: string;
  nombre: string;
  precio: number;
  detalle: string;
  tallas: readonly string[];
  colores: readonly { nombre: string; foto: string }[];
  sello?: boolean;
};

export const articulos: Articulo[] = [
  {
    id: "camiseta-de-algodon", nombre: "Camiseta de algodón", precio: 12900,
    detalle: "Corte recto y estampa al frente.",
    tallas: ["S", "M", "L", "XL"], sello: true,
    colores: [{ nombre: "Oliva", foto: "/images/merch/camiseta-oliva.jpg" }, { nombre: "Crudo", foto: "/images/merch/camiseta-crudo.jpg" }],
  },
  {
    id: "tote-de-lona", nombre: "Tote de lona", precio: 6400,
    detalle: "Bolso de lona con asas largas.",
    tallas: [], sello: true,
    colores: [{ nombre: "Crudo", foto: "/images/merch/tote-crudo.jpg" }],
  },
  {
    id: "medias-acanaladas", nombre: "Medias acanaladas", precio: 4800,
    detalle: "Tejido acanalado con franjas.",
    tallas: ["S–M", "L–XL"],
    colores: [{ nombre: "Crudo y café", foto: "/images/merch/medias-crudo.jpg" }],
  },
  {
    id: "gorra-de-lona", nombre: "Gorra de lona", precio: 7900,
    detalle: "Gorra ajustable con sello al frente.",
    tallas: [], sello: true,
    colores: [{ nombre: "Oliva", foto: "/images/merch/gorra-oliva.jpg" }],
  },
];
