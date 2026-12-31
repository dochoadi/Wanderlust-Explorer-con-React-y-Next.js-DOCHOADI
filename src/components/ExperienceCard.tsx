import Image from "next/image";
import Link from "next/link";
import { FavoriteButton } from "@/components/FavoriteButton";
import { categoryLabels } from "@/lib/categoryLabels";
import { formatRating } from "@/lib/formatRating";
import type { Experience } from "@/types/experience";

interface ExperienceCardProps {
  experience: Experience;
  isFavorite: boolean;
  eagerImage: boolean;
  onToggleFavorite: (id: string) => void;
}

export function ExperienceCard({
  experience,
  isFavorite,
  eagerImage,
  onToggleFavorite,
}: ExperienceCardProps) {
  const { id, title, category, destination, price, rating, imageUrl } =
    experience;

  // scroll-mt-48 deja hueco para la barra fija al recorrer las tarjetas con el teclado
  return (
    <article className="relative h-full">
      <Link
        href={`/experiences/${id}`}
        className="group flex h-full scroll-mt-48 flex-col rounded-2xl"
      >
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-line">
          <Image
            src={imageUrl}
            alt={`Foto de ${title}`}
            fill
            loading={eagerImage ? "eager" : "lazy"}
            sizes="(min-width: 1280px) 290px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <span className="absolute top-3 left-3 rounded-full bg-surface px-3 py-1 text-sm font-medium shadow-badge">
            {categoryLabels[category]}
          </span>
        </div>
        <p className="mt-3 text-sm text-muted">{destination}</p>
        <h2 className="mt-0.5 line-clamp-2 text-lg leading-snug font-bold group-hover:text-accent">
          {title}
        </h2>
        {/* mt-auto empuja el pie hacia abajo para alinearlo en toda la fila */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span>
            <span aria-hidden="true">★ </span>
            <span className="sr-only">Valoración: </span>
            {formatRating(rating)}
          </span>
          <span className="text-lg font-bold">{price} €</span>
        </div>
      </Link>

      {/* Fuera del enlace: pulsar el corazón no abre el detalle */}
      <FavoriteButton
        title={title}
        isFavorite={isFavorite}
        onToggle={() => onToggleFavorite(id)}
      />
    </article>
  );
}
