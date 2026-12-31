"use client";

import { useRef } from "react";
import type { MouseEvent } from "react";
import { primaryButtonClasses } from "@/components/ButtonLink";
import { ExperienceGrid } from "@/components/ExperienceGrid";
import { FilterBar } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import { useFavorites } from "@/hooks/useFavorites";
import { useFilters } from "@/hooks/useFilters";
import type { Filters } from "@/lib/filterExperiences";

export function Explorer() {
  const { filters, results, setFilter, clearFilters } = useFilters();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const topRef = useRef<HTMLDivElement>(null);

  // Al filtrar con la página bajada, vuelve al principio de los resultados.
  function changeFilter(name: keyof Filters, value: string) {
    setFilter(name, value);
    const top = topRef.current;
    if (top && top.getBoundingClientRect().top < 0) {
      top.scrollIntoView();
    }
  }

  // Safari no enfoca los botones al pulsarlos. Al hacerlo aquí, el campo pierde
  // el foco y useSyncedInput puede vaciarlo.
  function handleClear(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.focus();
    clearFilters();
  }

  return (
    <div ref={topRef} className="mt-3">
      {/* Solo se queda fija si la pantalla es alta: en un móvil en horizontal taparía media */}
      <div className="top-0 z-10 -mx-4 flex flex-col gap-2 border-b border-line bg-background px-4 py-3 sm:-mx-6 sm:px-6 [@media(min-height:540px)]:sticky">
        <SearchBar
          value={filters.search}
          onChange={(value) => changeFilter("search", value)}
        />
        <FilterBar
          filters={filters}
          onFilterChange={changeFilter}
          onClear={handleClear}
        />
      </div>

      <p role="status" className="py-5 font-medium">
        {results.length === 0
          ? "No se encontraron resultados"
          : `${results.length} ${results.length === 1 ? "experiencia" : "experiencias"}`}
      </p>

      {results.length === 0 ? (
        <>
          <p className="mb-6 max-w-prose text-lg leading-relaxed">
            Prueba con una palabra más corta, otra categoría u otro destino.
            Las ciudades y los países van en inglés, como Rome o Croatia.
          </p>
          <button
            type="button"
            onClick={handleClear}
            className={primaryButtonClasses}
          >
            Limpiar filtros
          </button>
        </>
      ) : (
        <ExperienceGrid
          experiences={results}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </div>
  );
}
