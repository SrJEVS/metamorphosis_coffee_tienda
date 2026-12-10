export type ResenaCatalogo = {
  nombre: string;
  texto: string;
  estrellas: number;
};

export const resenasGenerales: ResenaCatalogo[] = [
  { nombre: "Reseña de muestra", texto: "Un café que dan ganas de volver a preparar.", estrellas: 5 },
  { nombre: "Reseña de muestra", texto: "Me gustó poder elegir cómo recibirlo.", estrellas: 5 },
  { nombre: "Reseña de muestra", texto: "Las notas de cata ayudan a elegir.", estrellas: 5 },
];

// Usamos el identificador del café que aparece en la dirección de su ficha.
export const resenasPorCafe: Partial<Record<string, ResenaCatalogo[]>> = {
  "almirante-rojo": [
    { nombre: "Reseña de muestra", texto: "Destaca la cereza al inicio y el cacao al final.", estrellas: 5 },
  ],
};
