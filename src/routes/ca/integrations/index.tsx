import { createFileRoute } from "@tanstack/react-router";
import { IntegrationsHubPage } from "@/components/site/IntegrationsHubPage";
import { hubHead } from "@/lib/integration-heads";
import { getServerNow } from "@/lib/server-time.functions";

export const Route = createFileRoute("/ca/integrations/")({
  // The server's clock, for the footer's upcoming tax deadlines.
  loader: async () => ({ now: await getServerNow() }),
  head: () => hubHead("en"),
  component: Page,
});

function Page() {
  return <IntegrationsHubPage lang="en" now={Route.useLoaderData().now} />;
}
