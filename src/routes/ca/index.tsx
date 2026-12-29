import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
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
import {
  Faq,
  accountFaqItems,
  accountingFaqItems,
  landingFaqItems,
  faqItems,
} from "@/components/site/Faq";
import { Integrations } from "@/components/site/Integrations";
import { StickyMobileCta } from "@/components/site/StickyMobileCta";
import { Footer } from "@/components/site/Footer";
import {
  pageSEO,
  regionHreflang,
  softwareApplicationJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/lib/seo";
import { priceSummary } from "@/lib/pricing";

/** The landing FAQ: account answers, three general ones, then integrations (also the JSON-LD order). */
const integrationsFaqGroup = { category: "Integrations", items: accountingFaqItems(faqItems) };
const accountFaqGroup = { category: "Account & Data", items: accountFaqItems(faqItems) };
const landingFaqs = [
  ...accountFaqGroup.items,
  ...landingFaqItems(faqItems),
  ...integrationsFaqGroup.items,
];

export const Route = createFileRoute("/ca/")({
  // Roadmap data for the hero's "New · …" pill (server-rendered).
  // Plus the server's clock, for the footer's upcoming tax deadlines.
  loader: async () => {
    const [roadmap, now] = await Promise.all([getRoadmap(), getServerNow()]);
    return { roadmap, now };
  },
  staleTime: ROADMAP_STALE_TIME_MS,
  headers: ({ loaderData }) => ({ "Cache-Control": roadmapCacheControl(loaderData?.roadmap) }),
  head: () => {
    const seo = pageSEO({
      path: "/ca",
      title: "CRA-Ready Receipt & Mileage Tracker, Canada | ReceiptOne",
      description: `Snap receipts, track mileage and GST/HST, export CRA-ready T2125 reports, or send receipts to QuickBooks, Xero or FreshBooks. ${priceSummary("ca")}`,
      ogTitle: "ReceiptOne Canada | Receipt, Expense & Mileage Tracker",
      ogDescription:
        "Turn receipts into CRA-ready expense reports automatically. Built for Canadian freelancers, contractors, and small businesses.",
      hreflang: regionHreflang("/ca"),
    });
    return {
      meta: seo.meta,
      links: seo.links,
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(softwareApplicationJsonLd("ca")) },
        {
          type: "application/ld+json",
          children: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/ca" }])),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(faqJsonLd(landingFaqs)),
        },
      ],
    };
  },
  component: CanadaPage,
});

function CanadaPage() {
  const { roadmap, now } = Route.useLoaderData();
  return (
    <main
      data-interactive-page
      data-balance-headings
      className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased"
    >
      <Header />
      <TopBanner announcement={announcementFor(roadmap, "ca")} />
      <HowItWorks region="ca" />
      <InfoCards />
      <NotAll />
      <Integrations />
      <Testimonials />
      <Trust region="ca" />
      <Pricing region="ca" />
      <CanadaGuides />
      <Faq
        itemsCategory="Receipts & Taxes"
        firstGroup={accountFaqGroup}
        groups={[integrationsFaqGroup]}
      />
      <StickyMobileCta lang="en" />
      <Footer now={now} trademarks />
    </main>
  );
}

/** Key Canadian guides, linked from the home page just above the FAQ. */
const CA_ARTICLE_GUIDES = [
  {
    slug: "receipt-scanner-apps-canada-comparison",
    label: "Best receipt scanner apps in Canada, prices compared",
  },
  {
    slug: "quickbooks-vs-receiptone-canada",
    label: "QuickBooks vs ReceiptOne for Canadian freelancers",
  },
  { slug: "t2125-form-guide-canada", label: "Form T2125 explained, line by line" },
  {
    slug: "mileage-tracking-apps-canada",
    label: "Best mileage tracking apps for Canadian freelancers",
  },
] as const;

// Links with this class carry data-no-anim: the card has its own border and
// hover, so the global li link underline would draw a second line inside it.
const guideCardClass =
  "group flex h-full items-center justify-between gap-3 rounded-card border border-hairline bg-white p-3 text-body text-ink shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)]";

function GuideArrow() {
  return (
    <ArrowRight
      className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
      aria-hidden
    />
  );
}

function CanadaGuides() {
  return (
    <section className="w-full px-4 pt-4 pb-4 sm:px-6 sm:pt-6 sm:pb-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mx-auto mb-4 max-w-2xl text-center">
          <p className="eyebrow">Guides</p>
          <h2 className="mt-1 text-ink">
            Guides for <span className="whitespace-nowrap">self-employed</span> Canadians
          </h2>
        </div>
        {/* Doubled columns, as in NotAll: each card spans two, so the short last
            row (cards 4 and 5 on lg, card 5 on sm) centres itself. */}
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {CA_ARTICLE_GUIDES.map((guide, i) => (
            <li key={guide.slug} className={`sm:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}>
              <Link
                to="/articles/$slug"
                params={{ slug: guide.slug }}
                data-no-anim
                className={guideCardClass}
              >
                {guide.label}
                <GuideArrow />
              </Link>
            </li>
          ))}
          <li className="sm:col-span-2 sm:col-start-2 lg:col-start-auto">
            <Link to="/ca/mileage-log-template" data-no-anim className={guideCardClass}>
              Free CRA mileage log template
              <GuideArrow />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
