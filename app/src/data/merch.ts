export const categoriasMerch = [
  { id: "camisas", nombre: "Camisas" },
  { id: "llaveros-y-pines", nombre: "Llaveros y pines" },
  { id: "stickers", nombre: "Stickers" },
  { id: "gorras", nombre: "Gorras" },
  { id: "tote-bags", nombre: "Tote bags" },
  { id: "medias", nombre: "Medias" },
] as const;

export type Articulo = {
  id: string;
  categoria: (typeof categoriasMerch)[number]["id"];
  nombre: string;
  precio: number;
  detalle: string;
  tallas: readonly string[];
  colores: readonly { nombre: string; foto: string }[];
  sello?: boolean;
};

export const articulos: Articulo[] = [
  {
    id: "camiseta-de-algodon", categoria: "camisas", nombre: "Camiseta de algodón", precio: 12900,
    detalle: "Corte recto y estampa al frente.",
    tallas: ["S", "M", "L", "XL"], sello: true,
    colores: [{ nombre: "Oliva", foto: "/images/merch/camiseta-oliva.jpg" }, { nombre: "Crudo", foto: "/images/merch/camiseta-crudo.jpg" }],
  },
  {
    id: "camiseta-cosecha", categoria: "camisas", nombre: "Camiseta Cosecha", precio: 13900,
    detalle: "Algodón oliva lavado con una estampa de mariposa, hojas y cerezas de café.",
    tallas: ["S", "M", "L", "XL"],
    colores: [{ nombre: "Oliva lavado", foto: "/images/merch/camiseta-cosecha.jpg" }],
  },
  {
    id: "llavero-cereza", categoria: "llaveros-y-pines", nombre: "Llavero Cerezas", precio: 3800,
    detalle: "Aro metálico con un racimo esmaltado inspirado en el fruto del café.",
    tallas: [],
    colores: [{ nombre: "Rojo cereza", foto: "/images/merch/llavero-cereza.jpg" }],
  },
  {
    id: "pin-mariposa", categoria: "llaveros-y-pines", nombre: "Pin Mariposa", precio: 3200,
    detalle: "Pin de esmalte con borde dorado, ala de mariposa y hojas de cafeto.",
    tallas: [],
    colores: [{ nombre: "Oliva y dorado", foto: "/images/merch/pin-mariposa.jpg" }],
  },
  {
    id: "stickers-botanicos", categoria: "stickers", nombre: "Set botánico", precio: 2600,
    detalle: "Cuatro stickers troquelados con motivos del cafetal y el emblema de la marca.",
    tallas: [],
    colores: [{ nombre: "Multicolor", foto: "/images/merch/stickers-botanicos.jpg" }],
  },
  {
    id: "sticker-sello", categoria: "stickers", nombre: "Sticker del emblema", precio: 1400,
    detalle: "Sticker mate con el emblema de Metamorphosis y un borde marfil.",
    tallas: [],
    colores: [{ nombre: "Marfil y oliva", foto: "/images/merch/sticker-sello.jpg" }],
  },
  {
    id: "tote-de-lona", categoria: "tote-bags", nombre: "Tote de lona", precio: 6400,
    detalle: "Bolso de lona con asas largas.",
    tallas: [], sello: true,
    colores: [{ nombre: "Crudo", foto: "/images/merch/tote-crudo.jpg" }],
  },
  {
    id: "tote-botanico", categoria: "tote-bags", nombre: "Tote Botánica", precio: 7400,
    detalle: "Bolso de lona oliva con asas largas y una estampa inspirada en el cafetal.",
    tallas: [],
    colores: [{ nombre: "Oliva", foto: "/images/merch/tote-botanico.jpg" }],
  },
  {
    id: "medias-acanaladas", categoria: "medias", nombre: "Medias acanaladas", precio: 4800,
    detalle: "Tejido acanalado con franjas.",
    tallas: ["S–M", "L–XL"],
    colores: [{ nombre: "Crudo y café", foto: "/images/merch/medias-crudo.jpg" }],
  },
  {
    id: "gorra-de-lona", categoria: "gorras", nombre: "Gorra de lona", precio: 7900,
    detalle: "Gorra ajustable con sello al frente.",
    tallas: [], sello: true,
    colores: [{ nombre: "Oliva", foto: "/images/merch/gorra-oliva.jpg" }],
  },
  {
    id: "gorra-cosecha", categoria: "gorras", nombre: "Gorra Cosecha", precio: 8600,
    detalle: "Gorra ajustable en sarga color arena con cerezas y hojas bordadas al frente.",
    tallas: [],
    colores: [{ nombre: "Arena", foto: "/images/merch/gorra-cosecha.jpg" }],
  },
];
