import type { ReactNode } from "react";

// Mismo ancho máximo y márgenes en todas las páginas
export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      {children}
    </main>
  );
}

// Mismo título principal en todas, menos en la portada, que lo lleva más grande
export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
      {children}
    </h1>
  );
}
