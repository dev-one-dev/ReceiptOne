import { createFileRoute } from "@tanstack/react-router";
import { getRoadmap, ROADMAP_STALE_TIME_MS } from "@/lib/roadmap.functions";
import { getServerNow } from "@/lib/server-time.functions";
import { announcementFor, roadmapCacheControl } from "@/lib/roadmap";
import { Header } from "@/components/site/Header";
import { TopBanner } from "@/components/site/TopBanner";
import { HowItWorks } from "@/components/site/HowItWorks";
import { InfoCards } from "@/components/site/InfoCards";
import { NotAll } from "@/components/site/NotAll";
import { Testimonials } from "@/components/site/Testimonials";
import { Trust } from "@/components/site/Trust";
import { Pricing } from "@/components/site/Pricing";
import { Faq, accountFaqItems, accountingFaqItems, landingFaqItems } from "@/components/site/Faq";
import { Integrations } from "@/components/site/Integrations";
import { StickyMobileCta } from "@/components/site/StickyMobileCta";
import { Footer } from "@/components/site/Footer";
import { faqItemsFR } from "@/lib/faq.fr";
import {
  pageSEO,
  regionHreflang,
  softwareApplicationJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/lib/seo";
import { priceSummary } from "@/lib/pricing";

/** The landing FAQ: account answers, three general ones, then integrations (also the JSON-LD order). */
const integrationsFaqGroup = { category: "Intégrations", items: accountingFaqItems(faqItemsFR) };
const accountFaqGroup = { category: "Compte et données", items: accountFaqItems(faqItemsFR) };
const landingFaqs = [
  ...accountFaqGroup.items,
  ...landingFaqItems(faqItemsFR),
  ...integrationsFaqGroup.items,
];

/** French counterpart of /ca: the same Canadian sections, prices and stores, in fr-CA. */
export const Route = createFileRoute("/fr/")({
  // Roadmap data for the hero's "Nouveau · …" pill (server-rendered).
  // Plus the server's clock, for the footer's upcoming tax deadlines.
  loader: async () => {
    const [roadmap, now] = await Promise.all([getRoadmap(), getServerNow()]);
    return { roadmap, now };
  },
  staleTime: ROADMAP_STALE_TIME_MS,
  headers: ({ loaderData }) => ({
    "Cache-Control": roadmapCacheControl(loaderData?.roadmap),
  }),
  head: () => {
    const seo = pageSEO({
      path: "/fr",
      title: "Suivi des reçus et du kilométrage pour l'ARC | ReceiptOne",
      description: `Vos reçus, votre kilométrage et la TPS/TVH en rapports T2125 pour l'ARC, ou envoyés à QuickBooks, Xero ou FreshBooks. ${priceSummary("ca", "fr")}`,
      ogTitle: "ReceiptOne Canada | Suivi des reçus, des dépenses et du kilométrage",
      ogDescription:
        "Transformez automatiquement vos reçus en rapports de dépenses prêts pour l'ARC. Conçu pour les travailleurs autonomes, les contractuels et les petites entreprises du Canada.",
      hreflang: regionHreflang("/ca"),
    });
    return {
      meta: [...seo.meta, { property: "og:locale", content: "fr_CA" }],
      links: seo.links,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(softwareApplicationJsonLd("ca", "fr")),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbJsonLd([{ name: "Accueil", path: "/fr" }])),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(faqJsonLd(landingFaqs)),
        },
      ],
    };
  },
  component: FrenchPage,
});

function FrenchPage() {
  const { roadmap, now } = Route.useLoaderData();
  return (
    <main
      data-interactive-page
      data-balance-headings
      className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased"
    >
      <Header />
      <TopBanner announcement={announcementFor(roadmap, "fr")} />
      <HowItWorks region="ca" />
      <InfoCards />
      <NotAll />
      <Integrations />
      <Testimonials />
      <Trust region="ca" />
      <Pricing region="ca" />
      <Faq
        items={faqItemsFR}
        helpCenterPath="/fr/faq"
        itemsCategory="Reçus et taxes"
        firstGroup={accountFaqGroup}
        groups={[integrationsFaqGroup]}
      />
      <StickyMobileCta lang="fr" />
      <Footer now={now} trademarks />
    </main>
  );
}
