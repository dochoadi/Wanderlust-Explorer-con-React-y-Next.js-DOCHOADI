"use client";

import type { MouseEvent } from "react";
import { experiences } from "@/data/experiences";
import { useSyncedInput } from "@/hooks/useSyncedInput";
import { categoryLabels } from "@/lib/categoryLabels";
import { MAX_FILTER_LENGTH } from "@/lib/filterExperiences";
import type { Filters } from "@/lib/filterExperiences";
import { CATEGORIES } from "@/types/experience";

interface FilterBarProps {
  filters: Filters;
  onFilterChange: (name: keyof Filters, value: string) => void;
  onClear: (event: MouseEvent<HTMLButtonElement>) => void;
}

const categoryOptions = [
  { value: "", label: "Todas" },
  ...CATEGORIES.map((category) => ({
    value: category.toLowerCase(),
    label: categoryLabels[category],
  })),
];

// "Dubrovnik, Croatia" aporta dos sugerencias; Set quita las repetidas.
const destinationOptions = [
  ...new Set(experiences.flatMap(({ destination }) => destination.split(", "))),
].sort();

export function FilterBar({
  filters,
  onFilterChange,
  onClear,
}: FilterBarProps) {
  const destinationRef = useSyncedInput(filters.destination);
  const activeCategory = filters.category.toLowerCase();

  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
      {/* El relleno deja sitio al borde de foco dentro de la fila deslizable */}
      <div
        role="group"
        aria-label="Categoría"
        className="-m-1.5 flex gap-2 overflow-x-auto p-1.5 [scrollbar-width:none]"
      >
        {categoryOptions.map(({ value, label }) => {
          const selected = activeCategory === value;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={selected}
              onClick={() => onFilterChange("category", value)}
              className={`h-11 shrink-0 cursor-pointer rounded-full border px-4 font-medium ${
                selected
                  ? "border-accent bg-accent text-surface"
                  : "border-muted bg-surface hover:border-accent"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <input
          ref={destinationRef}
          list="destinations"
          maxLength={MAX_FILTER_LENGTH}
          defaultValue={filters.destination}
          onChange={(event) =>
            onFilterChange("destination", event.target.value)
          }
          aria-label="Ciudad o país"
          placeholder="Ciudad o país"
          className="h-11 w-full min-w-0 rounded-full border border-muted bg-surface px-4 placeholder:text-muted lg:w-56"
        />
        <datalist id="destinations">
          {destinationOptions.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <button
          type="button"
          onClick={onClear}
          className="h-11 shrink-0 cursor-pointer rounded-full px-2 font-medium text-accent underline underline-offset-4"
        >
          Limpiar filtros
        </button>
      </div>
    </div>
  );
}
