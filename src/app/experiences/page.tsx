import { Suspense } from "react";
import { Explorer } from "@/components/Explorer";
import { PageLayout, PageTitle } from "@/components/PageLayout";

export default function ExperiencesPage() {
  return (
    <PageLayout>
      <PageTitle>Explora experiencias</PageTitle>
      {/* Explorer lee la URL, que no se conoce al compilar */}
      <Suspense fallback={<p className="mt-6">Cargando experiencias…</p>}>
        <Explorer />
      </Suspense>
    </PageLayout>
  );
}
