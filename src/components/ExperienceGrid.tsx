import { ExperienceCard } from "@/components/ExperienceCard";
import type { Experience } from "@/types/experience";

interface ExperienceGridProps {
  experiences: Experience[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
}

export function ExperienceGrid({
  experiences,
  favoriteIds,
  onToggleFavorite,
}: ExperienceGridProps) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {experiences.map((experience, index) => (
        <li key={experience.id}>
          <ExperienceCard
            experience={experience}
            isFavorite={favoriteIds.includes(experience.id)}
            // Las cuatro primeras fotos se ven al entrar: no esperan al scroll
            eagerImage={index < 4}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  );
}
