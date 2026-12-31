"use client";

import { ButtonLink } from "@/components/ButtonLink";
import { useFavorites } from "@/hooks/useFavorites";

// Usuario inventado: la app no tiene registro ni inicio de sesión.
const user = {
  name: "Lucía Romero",
  initials: "LR",
  city: "Valencia, España",
  bio: "Viajo con mochila pequeña y mucha hambre. Me pierdo a propósito en los mercados y siempre busco un sitio con vistas para ver amanecer.",
};

export default function ProfilePage() {
  const { favoriteIds } = useFavorites();
  const count = favoriteIds.length;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
        <div
          aria-hidden="true"
          className="flex size-28 shrink-0 items-center justify-center rounded-full bg-accent text-4xl font-extrabold text-surface"
        >
          {user.initials}
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {user.name}
          </h1>
          <p className="mt-1 text-muted">{user.city}</p>
          <p className="mt-4 max-w-prose text-lg leading-relaxed">{user.bio}</p>

          <p className="mt-8 mb-6 flex items-baseline gap-3 border-t border-line pt-6">
            <span className="text-5xl font-extrabold">{count}</span>{" "}
            {count === 1 ? "experiencia guardada" : "experiencias guardadas"}
          </p>
          <ButtonLink href="/favorites">Ver favoritos</ButtonLink>
        </div>
      </div>
    </main>
  );
}
