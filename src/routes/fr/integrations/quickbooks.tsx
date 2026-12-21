import { createFileRoute } from "@tanstack/react-router";
import { QuickBooksIntegrationPage } from "@/components/site/QuickBooksIntegrationPage";
import { getServerNow } from "@/lib/server-time.functions";
import { qboHead } from "@/lib/quickbooks-page-head";

/** QuickBooks Online integration, French (fr-CA). English twin: /ca/integrations/quickbooks. */
export const Route = createFileRoute("/fr/integrations/quickbooks")({
  // The server's clock, for the footer's upcoming tax deadlines.
  loader: async () => ({ now: await getServerNow() }),
  head: () => qboHead("fr"),
  component: QuickBooksRouteFr,
});

function QuickBooksRouteFr() {
  return <QuickBooksIntegrationPage lang="fr" now={Route.useLoaderData().now} />;
}
