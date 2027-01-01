export const CATEGORIES = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
] as const;

// Une los valores de la lista: "Adventure" | "Culture" | "Food" | ...
export type Category = (typeof CATEGORIES)[number];

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: Category;
  destination: string; // "Ciudad, País", con el país en inglés
  price: number; // en euros
  rating: number; // de 0 a 5
  imageUrl: string;
  imageCredit: string; // autor y licencia de la foto
}
