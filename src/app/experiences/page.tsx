import { Suspense } from "react";
import { Explorer } from "@/components/Explorer";

export default function ExperiencesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="mb-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Explora experiencias
      </h1>
      {/* Explorer lee la URL, que no se conoce al compilar */}
      <Suspense fallback={<p>Cargando experiencias…</p>}>
        <Explorer />
      </Suspense>
    </main>
  );
}
