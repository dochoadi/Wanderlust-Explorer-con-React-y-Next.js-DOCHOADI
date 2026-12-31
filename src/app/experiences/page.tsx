"use client";

import { ExperienceGrid } from "@/components/ExperienceGrid";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/hooks/useFavorites";

// Versión provisional: la búsqueda y los filtros llegan en la fase 4.
export default function ExperiencesPage() {
  const { favoriteIds, toggleFavorite } = useFavorites();

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Explora experiencias
      </h1>
      <ExperienceGrid
        experiences={experiences}
        favoriteIds={favoriteIds}
        onToggleFavorite={toggleFavorite}
      />
    </main>
  );
}
