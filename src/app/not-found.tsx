import { ButtonLink } from "@/components/ButtonLink";
import { PageLayout, PageTitle } from "@/components/PageLayout";

export default function NotFound() {
  return (
    <PageLayout>
      <PageTitle>No encontramos esta página</PageTitle>
      <p className="mt-4 mb-6 max-w-prose text-lg leading-relaxed">
        Puede que la dirección esté mal escrita o que la experiencia no exista.
        Vuelve al explorador para ver todas las disponibles.
      </p>
      <ButtonLink href="/experiences">Explorar experiencias</ButtonLink>
    </PageLayout>
  );
}
