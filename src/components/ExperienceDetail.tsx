"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { FavoriteButton } from "@/components/FavoriteButton";
import { PageLayout, PageTitle } from "@/components/PageLayout";
import { useFavorites } from "@/hooks/useFavorites";
import { categoryLabels } from "@/lib/categoryLabels";
import { formatRating } from "@/lib/formatRating";
import type { Experience } from "@/types/experience";

interface ExperienceDetailProps {
  experience: Experience;
}

const breadcrumbs = [
  { href: "/", label: "Inicio" },
  { href: "/experiences", label: "Explorar" },
];

function BreadcrumbSeparator() {
  return (
    <span aria-hidden="true" className="text-muted">
      /
    </span>
  );
}

export function ExperienceDetail({ experience }: ExperienceDetailProps) {
  const { favoriteIds, toggleFavorite } = useFavorites();

  // Pone el título de la experiencia en la pestaña y, al salir, deja el anterior.
  useEffect(() => {
    const previousTitle = document.title;
    const title = `${experience.title} | Wanderlust Explorer`;
    document.title = title;

    // En desarrollo, Next.js repone el título general un instante después.
    // El observador avisa de ese cambio y volvemos a poner el nuestro.
    const observer = new MutationObserver(() => {
      if (document.title !== title) {
        document.title = title;
      }
    });
    observer.observe(document.head, { childList: true });

    return () => {
      observer.disconnect();
      document.title = previousTitle;
    };
  }, [experience.title]);

  return (
    <PageLayout>
      <nav aria-label="Migas de pan" className="-mt-4">
        <ol className="flex items-center gap-x-2">
          {breadcrumbs.map(({ href, label }) => (
            <li key={href} className="flex items-center gap-2">
              {href !== "/" && <BreadcrumbSeparator />}
              <Link
                href={href}
                className="flex min-h-11 min-w-11 items-center text-accent underline underline-offset-4"
              >
                {label}
              </Link>
            </li>
          ))}
          {/* En móvil no cabe en la línea, y el título grande está justo debajo */}
          <li
            aria-current="page"
            className="hidden items-center gap-2 text-muted sm:flex"
          >
            <BreadcrumbSeparator />
            {experience.title}
          </li>
        </ol>
      </nav>

      <article className="mt-2 grid gap-6 lg:grid-cols-5 lg:gap-12">
        <figure className="lg:col-span-3">
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-line">
            <Image
              src={experience.imageUrl}
              alt={`Foto de ${experience.title}`}
              fill
              preload
              sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            <FavoriteButton
              title={experience.title}
              isFavorite={favoriteIds.includes(experience.id)}
              onToggle={() => toggleFavorite(experience.id)}
            />
          </div>
          <figcaption className="mt-2 text-sm text-muted">
            Foto: {experience.imageCredit}
          </figcaption>
        </figure>

        <div className="lg:col-span-2 lg:self-center">
          <p className="text-muted">{experience.destination}</p>
          <PageTitle>{experience.title}</PageTitle>
          <p className="mt-4 max-w-prose text-lg leading-relaxed">
            {experience.description}
          </p>
          <dl className="mt-6 grid grid-cols-[auto_1fr] items-baseline gap-x-8 gap-y-2 border-t border-line pt-6">
            <dt className="text-muted">Categoría</dt>
            <dd className="font-medium">
              {categoryLabels[experience.category]}
            </dd>
            <dt className="text-muted">Valoración</dt>
            <dd className="font-medium">
              <span aria-hidden="true">★ </span>
              {formatRating(experience.rating)} de 5
            </dd>
            <dt className="text-muted">Precio</dt>
            <dd className="text-3xl font-extrabold">{experience.price} €</dd>
          </dl>
        </div>
      </article>
    </PageLayout>
  );
}
