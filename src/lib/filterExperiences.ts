import type { Experience } from "@/types/experience";

export interface Filters {
  search: string;
  category: string;
  destination: string;
}

// Tope para la búsqueda y el destino: una regex gigante rompe la página.
export const MAX_FILTER_LENGTH = 100;

// "Medellín" → "Medellin". NFD separa cada letra de su tilde y luego se borran
// las tildes. La "ø" no se separa, así que se cambia a mano.
function removeAccents(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ø/gi, "o");
}

// Pone una barra invertida delante de los caracteres especiales de una regex,
// para que "(" o "." se busquen como texto normal.
function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// "Dubrovnik, Croatia" → ["dubrovnik", "croatia"]
function getPlaces(destination: string) {
  return removeAccents(destination).toLowerCase().split(", ");
}

export function filterExperiences(
  list: Experience[],
  { search, category, destination }: Filters,
): Experience[] {
  const titleRegex = new RegExp(
    escapeRegExp(removeAccents(search.trim())),
    "i",
  );
  const wantedCategory = category.toLowerCase();
  const wantedDestination = removeAccents(destination.trim()).toLowerCase();

  // Si el texto es justo una ciudad o un país, se exige que coincida entero:
  // así "Ica" no encuentra también "Costa Rica". Si no, basta con contenerlo.
  const isExactPlace = list.some(({ destination }) =>
    getPlaces(destination).includes(wantedDestination),
  );

  function matchesDestination(destination: string) {
    return isExactPlace
      ? getPlaces(destination).includes(wantedDestination)
      : removeAccents(destination).toLowerCase().includes(wantedDestination);
  }

  // Un filtro vacío no descarta nada: cualquier texto contiene el texto vacío.
  return list.filter(
    (experience) =>
      titleRegex.test(removeAccents(experience.title)) &&
      (wantedCategory === "" ||
        experience.category.toLowerCase() === wantedCategory) &&
      matchesDestination(experience.destination),
  );
}
