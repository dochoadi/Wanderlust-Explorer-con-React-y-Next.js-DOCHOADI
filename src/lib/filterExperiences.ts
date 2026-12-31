import type { Experience } from "@/types/experience";

export interface Filters {
  search: string;
  category: string;
  destination: string;
}

// Pone una barra invertida delante de los caracteres especiales de una regex,
// para que "(" o "." se busquen como texto normal.
function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// "Dubrovnik, Croatia" → ["dubrovnik", "croatia"]
function getPlaces(destination: string) {
  return destination.toLowerCase().split(", ");
}

export function filterExperiences(
  list: Experience[],
  { search, category, destination }: Filters,
): Experience[] {
  const titleRegex = new RegExp(escapeRegExp(search.trim()), "i");
  const wantedCategory = category.toLowerCase();
  const wantedDestination = destination.trim().toLowerCase();

  // Si el texto es justo una ciudad o un país, se exige que coincida entero:
  // así "Ica" no encuentra también "Costa Rica". Si no, basta con contenerlo.
  const isExactPlace = list.some(({ destination }) =>
    getPlaces(destination).includes(wantedDestination),
  );

  function matchesDestination(destination: string) {
    return isExactPlace
      ? getPlaces(destination).includes(wantedDestination)
      : destination.toLowerCase().includes(wantedDestination);
  }

  // Un filtro vacío no descarta nada: cualquier texto contiene el texto vacío.
  return list.filter(
    (experience) =>
      titleRegex.test(experience.title) &&
      (wantedCategory === "" ||
        experience.category.toLowerCase() === wantedCategory) &&
      matchesDestination(experience.destination),
  );
}
