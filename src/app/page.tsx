import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { PageLayout } from "@/components/PageLayout";
import { experiences } from "@/data/experiences";

// Dubrovnik, Petra y Tromsø: tres viajes muy distintos para abrir la portada
const featuredIds = ["1", "40", "82"];
const featured = experiences.filter(({ id }) => featuredIds.includes(id));

export default function HomePage() {
  return (
    <PageLayout>
      <div className="grid gap-6 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-12">
        <h1 className="text-5xl leading-none font-extrabold tracking-tighter text-balance sm:text-7xl xl:text-8xl">
          Elige qué vivir en tu próximo viaje
        </h1>
        <div>
          <p className="mb-6 max-w-prose text-lg leading-relaxed">
            Busca entre {experiences.length} experiencias de aventura, cultura,
            gastronomía, bienestar y naturaleza, y guarda las que más te gusten.
          </p>
          <ButtonLink href="/experiences">Explorar experiencias</ButtonLink>
        </div>
      </div>

      {/* La primera foto es más ancha; en móvil solo se ve y se descarga esa */}
      <ul className="mt-10 grid gap-4 sm:grid-cols-[2fr_1fr_1fr]">
        {featured.map(({ id, title, destination, imageUrl }, index) => (
          <li key={id} className="not-first:hidden sm:not-first:block">
            <Link href={`/experiences/${id}`} className="group block rounded-2xl">
              <div className="relative h-56 overflow-hidden rounded-2xl bg-line lg:h-72">
                <Image
                  src={imageUrl}
                  alt={`Foto de ${title}`}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 font-medium group-hover:text-accent">
                {destination}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </PageLayout>
  );
}
