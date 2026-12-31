"use client";

import { ButtonLink } from "@/components/ButtonLink";
import { ExperienceGrid } from "@/components/ExperienceGrid";
import { PageLayout, PageTitle } from "@/components/PageLayout";
import { experiences } from "@/data/experiences";
import { useFavorites } from "@/hooks/useFavorites";

export default function FavoritesPage() {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const favorites = experiences.filter(({ id }) => favoriteIds.includes(id));

  return (
    <PageLayout>
      <PageTitle>Tus favoritos</PageTitle>
      <div className="mt-6">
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
      </div>
    </PageLayout>
  );
}
