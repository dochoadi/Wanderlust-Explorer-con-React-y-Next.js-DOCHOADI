import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        No encontramos esta página
      </h1>
      <p className="mt-4 mb-6 max-w-prose text-lg leading-relaxed">
        Puede que la dirección esté mal escrita o que la experiencia no exista.
        Vuelve al explorador para ver todas las disponibles.
      </p>
      <ButtonLink href="/experiences">Explorar experiencias</ButtonLink>
    </main>
  );
}
