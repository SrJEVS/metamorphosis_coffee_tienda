export type Cafe = {
  id: string;
  nombre: string;
  linea: "Regular" | "Premium";
  precio: number;
  notas: string[];
  acento: string;
  variedad: string;
  proceso: string;
  region: string;
  limitado?: boolean;
  altura?: string;
  sca?: number;
  productor?: string;
  fechaTueste?: string;
  foto?: string;
  fotoReverso?: string;
};

// Catálogo de muestra tomado de las pantallas del proyecto.
export const cafes: Cafe[] = [
  { id: "cafe-de-la-casa", nombre: "Café de la Casa", linea: "Regular", precio: 6800, notas: ["Cacao", "panela", "nuez"], acento: "#464B22", variedad: "Caturra", proceso: "Lavado", region: "Valle Central" },
  { id: "ladera-verde", nombre: "Ladera Verde", linea: "Regular", precio: 7200, notas: ["Manzana", "miel", "almendra"], acento: "#6F702C", variedad: "Catuaí", proceso: "Honey", region: "Occidente" },
  { id: "almirante-rojo", nombre: "Almirante Rojo", linea: "Premium", precio: 8900, notas: ["Cereza", "cacao", "mandarina"], acento: "#923128", variedad: "Catuaí", proceso: "Honey", region: "Tarrazú", limitado: true },
  { id: "flor-del-monte", nombre: "Flor del Monte", linea: "Premium", precio: 10500, notas: ["Jazmín", "durazno", "miel"], acento: "#654536", variedad: "Geisha", proceso: "Natural", region: "Brunca", limitado: true },
];

export const presentaciones = ["Grano", "Molido"] as const;
export const frecuencias = ["Compra única", "Semanal", "Quincenal", "Mensual"] as const;
export const pesoCafe = "250 g";
export const avisoMolienda = "Coordinaremos contigo por WhatsApp el tipo de molienda.";
