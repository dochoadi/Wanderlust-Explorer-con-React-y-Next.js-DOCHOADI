import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ExperienceDetail } from "@/components/ExperienceDetail";
import { experiences } from "@/data/experiences";

type ExperiencePageProps = PageProps<"/experiences/[id]">;

// Prepara al compilar una página por experiencia.
export function generateStaticParams() {
  return experiences.map(({ id }) => ({ id }));
}

export default function ExperiencePage({ params }: ExperiencePageProps) {
  return (
    <Suspense fallback={<p className="p-6">Cargando experiencia…</p>}>
      <ExperienceLoader params={params} />
    </Suspense>
  );
}

// Leer params es una espera, y Next.js pide hacerla dentro de <Suspense>.
async function ExperienceLoader({
  params,
}: Pick<ExperiencePageProps, "params">) {
  const { id } = await params;
  const experience = experiences.find((item) => item.id === id);

  if (!experience) {
    notFound();
  }

  return <ExperienceDetail experience={experience} />;
}
