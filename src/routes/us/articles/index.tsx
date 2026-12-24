import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ArticlesSection } from "@/components/site/ArticlesSection";
import { pageSEO, breadcrumbJsonLd, SITE_URL, regionHreflang } from "@/lib/seo";
import { US_ARTICLES, US_ARTICLES_INDEX_INDEXABLE } from "@/lib/articles.us";
import { NOINDEX_FOLLOW } from "@/lib/articles";
import { UsComingSoonBlock } from "@/components/site/UsComingSoon";
import { US_SITE_ENABLED } from "@/lib/us-site";

export const Route = (createFileRoute as any)("/us/articles/")({
  head: () => {
    const seo = pageSEO({
      path: "/us/articles",
      title: "Tax Guides for US Freelancers | ReceiptOne Knowledge Base",
      description:
        "IRS expense rules, Schedule C deductions, mileage tracking, and more. Free tax guides for US freelancers, 1099 contractors and the self-employed.",
      ogTitle: "US Freelancer Tax Guides | ReceiptOne",
      ogDescription:
        "Expert guides on IRS compliance, Schedule C, mileage tracking, and top deductions for self-employed Americans.",
      hreflang: regionHreflang("/articles"),
    });

    const breadcrumb = breadcrumbJsonLd([
      { name: "Home", path: "/us" },
      { name: "Articles", path: "/us/articles" },
    ]);

    const collectionJsonLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Tax Guides for US Freelancers",
      description:
        "A knowledge base of US tax and receipt management guides for freelancers and self-employed workers.",
      url: `${SITE_URL}/us/articles`,
      publisher: {
        "@type": "Organization",
        name: "ReceiptOne",
        url: SITE_URL,
      },
    };

    const itemListJsonLd = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Tax Guides for US Freelancers",
      url: `${SITE_URL}/us/articles`,
      numberOfItems: US_ARTICLES.length,
      itemListElement: US_ARTICLES.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/us/articles/${a.slug}`,
        name: a.title,
      })),
    };

    return {
      meta: US_ARTICLES_INDEX_INDEXABLE ? seo.meta : [...seo.meta, NOINDEX_FOLLOW],
      links: seo.links,
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(breadcrumb) },
        { type: "application/ld+json", children: JSON.stringify(collectionJsonLd) },
        { type: "application/ld+json", children: JSON.stringify(itemListJsonLd) },
      ],
    };
  },
  component: USArticlesIndexPage,
});

function USArticlesIndexPage() {
  return (
    <main
      data-interactive-page
      className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased"
    >
      <Header />

      {/* Page hero */}
      <section className="pt-24 pb-4 text-center">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">Knowledge Base</p>
          <h1 className="mt-3 text-ink">Tax guides for US freelancers</h1>
          <p className="mx-auto mt-4 max-w-xl font-sans text-body text-ink-60 sm:text-lead">
            IRS-ready tips on receipts, deductions, mileage, and Schedule C — written for 1099
            contractors and self-employed Americans.
          </p>
        </div>
      </section>

      <ArticlesSection
        articles={US_ARTICLES}
        showHeader={false}
        basePath="/us/articles"
        region="us"
      />

      {US_SITE_ENABLED ? <CtaBanner /> : <UsComingSoonBlock />}

      <Footer region="us" />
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
          Built for US freelancers who want to stay IRS-ready without the paperwork headache.
        </p>
        <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to={"/us" as any}
            hash="pricing"
            className="inline-flex items-center gap-2 rounded-pill bg-ember px-6 py-3 font-sans text-sm font-semibold text-ink transition-all duration-200 hover:bg-ember-hover hover:shadow-[0_8px_24px_rgba(249,115,22,0.35)]"
          >
            See pricing
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link
            to={"/us" as any}
            className="inline-flex items-center gap-2 rounded-pill border border-hairline-void px-6 py-3 font-sans text-sm font-semibold text-paper transition-all duration-200 hover:border-paper-40 hover:bg-paper-05"
          >
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
}
