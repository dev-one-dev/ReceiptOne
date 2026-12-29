import { createFileRoute } from "@tanstack/react-router";
import { DriversPage } from "@/components/site/DriversPage";
import { driversHead } from "@/lib/drivers-head";
import { getServerNow } from "@/lib/server-time.functions";

export const Route = createFileRoute("/ca/drivers")({
  // The server's clock, for the footer's upcoming tax deadlines.
  loader: async () => ({ now: await getServerNow() }),
  head: () => driversHead("en"),
  component: Page,
});

function Page() {
  return <DriversPage lang="en" now={Route.useLoaderData().now} />;
}
