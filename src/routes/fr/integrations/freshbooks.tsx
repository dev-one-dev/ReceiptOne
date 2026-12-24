import { createFileRoute } from "@tanstack/react-router";
import { HeroPhoto } from "@/components/site/HeroPhoto";
import { IntegrationPage } from "@/components/site/IntegrationPage";
import { freshbooksHead } from "@/lib/integration-heads";
import { FRESHBOOKS_PHOTO } from "@/lib/integration-photos";
import { FRESHBOOKS_COPY, freshbooksCtaHref } from "@/lib/freshbooks-page";
import { getServerNow } from "@/lib/server-time.functions";

export const Route = createFileRoute("/fr/integrations/freshbooks")({
  // The server's clock, for the footer's upcoming tax deadlines.
  loader: async () => ({ now: await getServerNow() }),
  head: () => freshbooksHead("fr"),
  component: Page,
});

function Page() {
  return (
    <IntegrationPage
      lang="fr"
      now={Route.useLoaderData().now}
      copy={FRESHBOOKS_COPY.fr}
      faqId="freshbooks-faq"
      ctaHref={freshbooksCtaHref("fr")}
      brand="freshbooks"
      heroMedia={<HeroPhoto photo={FRESHBOOKS_PHOTO.photo} alt={FRESHBOOKS_PHOTO.alt.fr} />}
    />
  );
}
