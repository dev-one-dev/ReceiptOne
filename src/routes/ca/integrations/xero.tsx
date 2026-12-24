import { createFileRoute } from "@tanstack/react-router";
import { HeroPhoto } from "@/components/site/HeroPhoto";
import { IntegrationPage } from "@/components/site/IntegrationPage";
import { xeroHead } from "@/lib/integration-heads";
import { XERO_PHOTO } from "@/lib/integration-photos";
import { XERO_COPY, xeroCtaHref } from "@/lib/xero-page";
import { getServerNow } from "@/lib/server-time.functions";

export const Route = createFileRoute("/ca/integrations/xero")({
  // The server's clock, for the footer's upcoming tax deadlines.
  loader: async () => ({ now: await getServerNow() }),
  head: () => xeroHead("en"),
  component: Page,
});

function Page() {
  return (
    <IntegrationPage
      lang="en"
      now={Route.useLoaderData().now}
      copy={XERO_COPY.en}
      faqId="xero-faq"
      ctaHref={xeroCtaHref("en")}
      brand="xero"
      heroMedia={<HeroPhoto photo={XERO_PHOTO.photo} alt={XERO_PHOTO.alt.en} />}
    />
  );
}
