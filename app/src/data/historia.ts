export const historia = {
  titulo: "El precio empieza en la finca.",
  introduccion: "Pagamos a los productores el precio que ellos piden. Cada bolsa también es una oportunidad para conocer a quienes cultivan el café y a las personas que trabajan con ellos.",
  finca: "/images/fincas/panorama.jpg",
  capitulos: [
    { titulo: "Familias productoras", descripcion: "El conocimiento de la finca se comparte entre generaciones. Queremos darle espacio a las historias de las familias que cultivan el café.", foto: "/images/productores/familia.jpg", alt: "Imagen de referencia de una pareja en un cafetal" },
    { titulo: "Personas de la finca", descripcion: "La cosecha, la selección y el beneficiado pasan por muchas manos. Queremos darles voz a las personas detrás de cada etapa.", foto: "/images/productores/equipo.jpg", alt: "Imagen de referencia de un grupo de trabajadores en una finca" },
  ],
  proceso: [
    { titulo: "Cereza", descripcion: "Recolectamos el fruto maduro.", foto: "/images/fincas/cosecha.jpg", alt: "Cerezas maduras recogidas a mano" },
    { titulo: "Beneficio", descripcion: "El proceso da forma al perfil del café.", foto: "/images/proceso/beneficio.jpg", alt: "Cerezas de café entrando al equipo de beneficiado" },
    { titulo: "Secado", descripcion: "El grano pierde humedad de forma gradual.", foto: "/images/proceso/secado.jpg", alt: "Granos de café extendidos para el secado" },
    { titulo: "Tueste", descripcion: "El calor desarrolla los aromas del grano.", foto: "/images/proceso/tueste.jpg", alt: "Granos saliendo de la tostadora" },
    { titulo: "Taza", descripcion: "Preparamos el café y descubrimos sus notas.", foto: "/images/proceso/taza.jpg", alt: "Café de filtro servido en taza" },
  ],
  mariposa: {
    titulo: "La mariposa",
    descripcion: "La mariposa del logo se posa sobre las hojas del cafeto junto a sus cerezas. Nos recuerda la transformación que ocurre entre la cosecha y la taza.",
  },
} as const;
