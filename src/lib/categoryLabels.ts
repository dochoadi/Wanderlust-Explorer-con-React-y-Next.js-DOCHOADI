import type { Category } from "@/types/experience";

// Los datos guardan la categoría en inglés; la interfaz la muestra en español.
export const categoryLabels: Record<Category, string> = {
  Adventure: "Aventura",
  Culture: "Cultura",
  Food: "Gastronomía",
  Wellness: "Bienestar",
  Nature: "Naturaleza",
};
