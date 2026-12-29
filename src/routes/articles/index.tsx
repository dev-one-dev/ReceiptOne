import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { HERO_TOP } from "@/components/site/hero-top";
import { Footer } from "@/components/site/Footer";
import { getServerNow } from "@/lib/server-time.functions";
import { PageContainer } from "@/components/site/PageContainer";
import { ArticlesHub, PartJumpLinks } from "@/components/site/ArticlesHub";
import { pageSEO, breadcrumbJsonLd, SITE_URL, regionHreflang } from "@/lib/seo";
import { hubArticleOrder, resolveArticleParts } from "@/lib/articles.parts";

/** Resolved once at module load: an unknown slug in articles.parts throws here. */
const PARTS = resolveArticleParts();
const HUB_ARTICLES = hubArticleOrder();

export const Route = (createFileRoute as any)("/articles/")({
  // The server's clock, for the footer's upcoming tax deadlines.
  loader: async () => ({ now: await getServerNow() }),
  head: () => {
    const seo = pageSEO({
      path: "/articles",
      title: "Tax Guides for Self-Employed Canadians | ReceiptOne",
      description:
        "CRA receipt rules, GST/HST tracking, mileage deductions, and more. Free tax guides for Canadian freelancers, contractors and the self-employed.",
      ogTitle: "Canadian Freelancer Tax Guides | ReceiptOne",
      ogDescription:
        "Expert guides on CRA compliance, GST/HST, mileage tracking, and top deductions for self-employed Canadians.",
      hreflang: regionHreflang("/articles"),
    });

    const breadcrumb = breadcrumbJsonLd([
      { name: "Home", path: "/ca" },
      { name: "Articles", path: "/articles" },
    ]);

    const collectionJsonLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Tax guides for self-employed Canadians",
      description:
        "CRA-ready tips on receipts, GST/HST, mileage and deductions for freelancers, contractors and drivers.",
      url: `${SITE_URL}/articles`,
      publisher: {
        "@type": "Organization",
        name: "ReceiptOne",
        url: SITE_URL,
      },
    };

    const itemListJsonLd = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Tax guides for self-employed Canadians",
      url: `${SITE_URL}/articles`,
      numberOfItems: HUB_ARTICLES.length,
      itemListElement: HUB_ARTICLES.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/articles/${a.slug}`,
        name: a.title,
      })),
    };

    return {
      meta: seo.meta,
      links: seo.links,
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(breadcrumb) },
        { type: "application/ld+json", children: JSON.stringify(collectionJsonLd) },
        { type: "application/ld+json", children: JSON.stringify(itemListJsonLd) },
      ],
    };
  },
  component: ArticlesIndexPage,
});

function ArticlesIndexPage() {
  const { now } = Route.useLoaderData();
  return (
    <main
      data-interactive-page
      className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased"
    >
      <Header />

      {/* Page hero */}
      <section className={`${HERO_TOP} pb-4`}>
        <PageContainer>
          <p className="eyebrow">Knowledge Base</p>

          <h1 className="mt-3 text-ink">Tax guides for self-employed Canadians</h1>

          <p className="mt-4 font-sans text-body text-ink-60 sm:text-lead">
            CRA-ready tips on receipts, GST/HST, mileage and deductions for freelancers, contractors
            and drivers.
          </p>

          <PartJumpLinks parts={PARTS} />
        </PageContainer>
      </section>

      {/* Five parts: sticky contents sidebar on lg+, card grids on the right */}
      <ArticlesHub parts={PARTS} />

      {/* CTA strip */}
      <CtaBanner />

      <Footer region="ca" now={now} />
    </main>
  );
}

function CtaBanner() {
  return (
    <section data-surface="void" className="bg-ink py-6 sm:py-8">
      <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6 lg:px-8">
        <p className="eyebrow">Get Started</p>
        <h2 className="mt-2 text-paper">Start managing your receipts in minutes</h2>
        <p className="mx-auto mt-2 max-w-md font-sans text-body text-paper-60">
          Built for Canadian freelancers who want to stay CRA-ready without the paperwork headache.
        </p>
        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to={"/ca" as any}
            hash="pricing"
            className="inline-flex items-center gap-2 rounded-pill bg-ember px-6 py-3 font-sans text-sm font-semibold text-ink transition-all duration-200 hover:bg-ember-hover hover:shadow-[0_8px_24px_rgba(249,115,22,0.35)]"
          >
            See pricing
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            to={"/ca" as any}
            className="inline-flex items-center gap-2 rounded-pill border border-hairline-void px-6 py-3 font-sans text-sm font-semibold text-paper transition-all duration-200 hover:border-paper-40 hover:bg-paper-05"
          >
            See how ReceiptOne works
          </Link>
        </div>
      </div>
    </section>
  );
}
