import { createFileRoute } from "@tanstack/react-router";
import { QuickBooksIntegrationPage } from "@/components/site/QuickBooksIntegrationPage";
import { getServerNow } from "@/lib/server-time.functions";
import { qboHead } from "@/lib/quickbooks-page-head";

/** QuickBooks Online integration, English. French twin: /fr/integrations/quickbooks. */
export const Route = createFileRoute("/ca/integrations/quickbooks")({
  // The server's clock, for the footer's upcoming tax deadlines.
  loader: async () => ({ now: await getServerNow() }),
  head: () => qboHead("en"),
  component: QuickBooksRouteEn,
});

function QuickBooksRouteEn() {
  return <QuickBooksIntegrationPage lang="en" now={Route.useLoaderData().now} />;
}
