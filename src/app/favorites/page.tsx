"use client";

import { ButtonLink } from "@/components/ButtonLink";
import { ExperienceGrid } from "@/components/ExperienceGrid";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/hooks/useFavorites";

export default function FavoritesPage() {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const favorites = experiences.filter(({ id }) => favoriteIds.includes(id));

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Tus favoritos
      </h1>
      {favorites.length === 0 ? (
        <>
          <p className="mb-6 max-w-prose text-lg leading-relaxed">
            Todavía no has guardado ninguna experiencia. Pulsa el corazón de las
            que te gusten y las verás aquí.
          </p>
          <ButtonLink href="/experiences">Explorar experiencias</ButtonLink>
        </>
      ) : (
        <ExperienceGrid
          experiences={favorites}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </main>
  );
}
