"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { experiences } from "@/data/experiences";
import { filterExperiences, MAX_FILTER_LENGTH } from "@/lib/filterExperiences";
import type { Filters } from "@/lib/filterExperiences";

export function useFilters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  // Los filtros se leen siempre de la URL: no hay ninguna copia en useState.
  // slice recorta los textos enormes, vengan del campo o de un enlace.
  function readFilter(name: keyof Filters) {
    return (searchParams.get(name) ?? "").slice(0, MAX_FILTER_LENGTH);
  }

  const filters: Filters = {
    search: readFilter("search"),
    category: readFilter("category"),
    destination: readFilter("destination"),
  };

  const results = filterExperiences(experiences, filters);

  function setFilter(name: keyof Filters, value: string) {
    const params = new URLSearchParams(window.location.search);
    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }
    const query = params.toString();
    window.history.replaceState(
      null,
      "",
      query ? `${pathname}?${query}` : pathname,
    );
  }

  function clearFilters() {
    window.history.replaceState(null, "", pathname);
  }

  return { filters, results, setFilter, clearFilters };
}
