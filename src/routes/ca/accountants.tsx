import { createFileRoute } from "@tanstack/react-router";
import { AccountantsPage } from "@/components/site/AccountantsPage";
import { accountantsHead } from "@/lib/integration-heads";
import { getServerNow } from "@/lib/server-time.functions";

export const Route = createFileRoute("/ca/accountants")({
  // The server's clock, for the footer's upcoming tax deadlines.
  loader: async () => ({ now: await getServerNow() }),
  head: () => accountantsHead("en"),
  component: Page,
});

function Page() {
  return <AccountantsPage lang="en" now={Route.useLoaderData().now} />;
}
