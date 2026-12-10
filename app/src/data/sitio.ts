export const sitio = {
  nombre: "Metamorphosis Specialty Coffee",
  idioma: "es-CR",
  descripcion: "Café de especialidad de Costa Rica. Pagamos a quienes lo cultivan el precio que piden.",
  navegacion: [
    { titulo: "Inicio", ruta: "/" },
    { titulo: "Cafés", ruta: "/cafes" },
    { titulo: "Merch", ruta: "/merch" },
    { titulo: "Porqué Metamorphosis", ruta: "/porque-metamorphosis" },
    { titulo: "Contacto", ruta: "/contacto" },
  ],
  inicio: {
    titulo: "Todo empieza",
    tituloCursiva: "con la cereza.",
    accion: "Explorar cafés",
  },
} as const;
