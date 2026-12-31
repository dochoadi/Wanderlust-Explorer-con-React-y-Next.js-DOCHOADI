import Image from "next/image";
import Link from "next/link";
import { categoryLabels } from "@/lib/categoryLabels";
import type { Experience } from "@/types/experience";

interface ExperienceCardProps {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function ExperienceCard({
  experience,
  isFavorite,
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
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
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
            {rating.toFixed(1).replace(".", ",")}
          </span>
          <span className="text-lg font-bold">{price} €</span>
        </div>
      </Link>

      {/* Fuera del enlace: pulsar el corazón no abre el detalle */}
      <button
        type="button"
        aria-pressed={isFavorite}
        aria-label={`Guardar ${title} en favoritos`}
        onClick={() => onToggleFavorite(id)}
        className="absolute top-2 right-2 flex size-11 scroll-mt-48 cursor-pointer items-center justify-center rounded-full bg-surface text-accent shadow-badge"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6"
          fill={isFavorite ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path d="M12 20.5 4.2 12.8a5 5 0 0 1 7.1-7.1l.7.7.7-.7a5 5 0 0 1 7.1 7.1Z" />
        </svg>
      </button>
    </article>
  );
}
