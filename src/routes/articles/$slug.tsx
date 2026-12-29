import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ArticleCardDate } from "@/components/site/ArticleCardDate";
import { CardImage } from "@/components/site/ArticlesSection";
import { PageContainer } from "@/components/site/PageContainer";
import { CorrectionLine } from "@/components/site/CorrectionLine";
import { getServerNow } from "@/lib/server-time.functions";
import { pageSEO, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { articleHreflang } from "@/lib/help-center";
import {
  getArticle,
  getRelatedArticles,
  articleJsonLd,
  articleFaq,
  ARTICLE_BYLINE,
  readingMinutes,
  articleOgImage,
  formatArticleDate,
  FAQ_HEADING,
  type ContentBlock,
  type Article,
  articleDisplayTitle,
  articleHeroSrcSet,
  ARTICLE_WIDE_HERO_SIZES,
} from "@/lib/articles";

export const Route = (createFileRoute as any)("/articles/$slug")({
  // An unknown slug throws notFound(): during SSR TanStack Start turns that
  // into a real 404 response (not a 200 "soft 404"), and the route's own
  // notFoundComponent renders the friendly page.
  // Plus the server's clock, for the footer's upcoming tax deadlines (also
  // carried on the notFound so the 404 page's footer matches).
  loader: async ({ params }: { params: { slug: string } }) => {
    const now = await getServerNow();
    if (!getArticle(params.slug)) throw notFound({ data: { now } });
    return { now };
  },
  head: ({ params }: { params: { slug: string } }) => {
    const article = getArticle(params.slug);

    if (!article) {
      return {
        meta: [
          { title: "Article Not Found | ReceiptOne" },
          { name: "robots", content: "noindex,nofollow" },
        ],
        links: [],
      };
    }

    const seo = pageSEO({
      path: `/articles/${article.slug}`,
      title: article.title,
      description: article.excerpt,
      ogType: "article",
      ogImage: articleOgImage(article),
      hreflang: articleHreflang(article.slug),
    });

    const breadcrumb = breadcrumbJsonLd([
      { name: "Home", path: "/ca" },
      { name: "Articles", path: "/articles" },
      { name: article.title, path: `/articles/${article.slug}` },
    ]);

    const faq = articleFaq(article);

    return {
      meta: [
        ...seo.meta,
        { property: "article:published_time", content: article.publishedAt },
        { property: "article:modified_time", content: article.updatedAt },
        { property: "article:author", content: ARTICLE_BYLINE },
        { property: "article:section", content: article.category },
        ...article.tags.map((tag) => ({ property: "article:tag", content: tag })),
      ],
      links: seo.links,
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(breadcrumb) },
        { type: "application/ld+json", children: JSON.stringify(articleJsonLd(article)) },
        ...(faq.length > 0
          ? [{ type: "application/ld+json", children: JSON.stringify(faqJsonLd(faq)) }]
          : []),
      ],
    };
  },
  component: ArticleDetailPage,
  notFoundComponent: ({ data }: { data?: { now?: string } }) => <ArticleNotFound now={data?.now} />,
});

/* ----------------------------- Not found ---------------------------------- */

function ArticleNotFound({ now }: { now?: string }) {
  return (
    <main
      data-interactive-page
      className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased"
    >
      <Header />
      <div className="mx-auto flex min-h-[60vh] max-w-[760px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-ink">Article not found</h1>
        <p className="mt-4 font-sans text-body text-ink-60">
          The article you're looking for doesn't exist or may have been moved.
        </p>
        <Link
          to={"/articles/" as any}
          className="mt-8 inline-flex items-center gap-2 rounded-pill border border-hairline px-5 py-2.5 font-sans text-sm font-semibold text-ink transition-all duration-200 hover:border-ink hover:bg-ink hover:text-paper"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to all articles
        </Link>
      </div>
      <Footer region="ca" now={now} />
    </main>
  );
}

/* ----------------------------- Content blocks ----------------------------- */

function renderBlock(block: ContentBlock, index: number) {
  switch (block.type) {
    case "p":
      return (
        <p key={index} className="mb-5 font-sans text-body text-ink-80">
          {block.text}
          {block.link && (
            <>
              {" "}
              <a
                href={block.link.href}
                data-no-anim
                className="text-ink underline underline-offset-2 hover:text-ink-80"
              >
                {block.link.label}
              </a>
            </>
          )}
        </p>
      );

    case "faq":
      return (
        <p key={index} className="mb-5 font-sans text-body text-ink-80">
          {block.q} {block.a}
        </p>
      );

    case "h2":
      return (
        <h2 key={index} className="mb-4 mt-10 text-h3 text-ink">
          {block.text}
        </h2>
      );

    case "h3":
      return (
        <h3 key={index} className="mb-3 mt-8 text-lead tracking-body text-ink">
          {block.text}
        </h3>
      );

    case "ul":
      return (
        <ul key={index} className="mb-5 space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ember" aria-hidden />
              <span className="font-sans text-body text-ink-80">{item}</span>
            </li>
          ))}
        </ul>
      );

    case "callout":
      return (
        <div
          key={index}
          className="mb-5 overflow-hidden rounded-card border border-hairline bg-paper"
        >
          <div className="flex gap-0">
            {/* Orange left stripe */}
            <div className="w-1 shrink-0 bg-ember" aria-hidden />
            <p className="p-6 font-sans text-body text-ink-80">{block.text}</p>
          </div>
        </div>
      );

    case "table":
      return (
        <figure key={index} className="mb-5">
          <div className="overflow-x-auto rounded-card border border-hairline bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left font-sans text-sm">
              <thead className="bg-ink-05">
                <tr>
                  {block.headers.map((h, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="border-b border-hairline px-3 py-2.5 align-bottom font-semibold text-ink"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r} className="border-b border-hairline last:border-b-0">
                    {row.map((cell, c) =>
                      c === 0 ? (
                        <th
                          key={c}
                          scope="row"
                          className="px-3 py-2.5 align-top font-semibold text-ink"
                        >
                          {cell}
                        </th>
                      ) : (
                        <td key={c} className="px-3 py-2.5 align-top text-ink-80">
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className="mt-2 font-sans text-sm text-ink-60">{block.caption}</figcaption>
        </figure>
      );

    case "sources":
      return (
        <div key={index} className="mb-5 font-sans text-sm text-ink-60">
          <p>
            Sources:{" "}
            {block.links.map((link, i) => (
              <span key={link.href}>
                {i > 0 && " · "}
                <a
                  href={link.href}
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  data-no-anim
                  className="text-ink-80 underline underline-offset-2 hover:text-ink"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </p>
          <p className="mt-1">{block.checked}</p>
        </div>
      );

    default:
      return null;
  }
}

/* ----------------------------- Optional boxes ----------------------------- */

/** "Quick answer" above the body. Ember is the border only; the text is ink. */
function QuickAnswer({ text }: { text: string }) {
  return (
    <div data-quick-answer className="mb-8 rounded-card border border-ember bg-white p-5 sm:p-6">
      <p className="eyebrow">Quick answer</p>
      <p className="mt-2 font-sans text-body text-ink-80">{text}</p>
    </div>
  );
}

/** "How ReceiptOne helps", before the FAQ: the callout's stripe with a checklist and a CTA link. */
function ReceiptOneHelps({ helps }: { helps: NonNullable<Article["receiptOneHelps"]> }) {
  return (
    <aside
      data-receiptone-helps
      aria-label="How ReceiptOne helps"
      className="mb-5 mt-10 overflow-hidden rounded-card border border-hairline bg-white"
    >
      <div className="flex gap-0">
        <div className="w-1 shrink-0 bg-ember" aria-hidden />
        <div className="p-6">
          <p className="eyebrow">How ReceiptOne helps</p>
          <ul className="mt-3 space-y-3">
            {helps.items.map((item, i) => (
              <li key={i} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ember" aria-hidden />
                <span className="font-sans text-body text-ink-80">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-sans text-body">
            <a
              href={helps.link.href}
              data-no-anim
              className="font-medium text-ink underline underline-offset-2 hover:text-ink-80"
            >
              {helps.link.label}
            </a>
          </p>
        </div>
      </div>
    </aside>
  );
}

/** Body blocks, with the optional helps box inserted before the FAQ heading (or at the end). */
function ArticleBody({ article }: { article: Article }) {
  const faqAt = article.body.findIndex((b) => b.type === "h2" && b.text === FAQ_HEADING);
  const split = faqAt === -1 ? article.body.length : faqAt;
  return (
    <>
      {article.quickAnswer && <QuickAnswer text={article.quickAnswer} />}
      {article.body.slice(0, split).map((block, i) => renderBlock(block, i))}
      {article.receiptOneHelps && <ReceiptOneHelps helps={article.receiptOneHelps} />}
      {article.body.slice(split).map((block, i) => renderBlock(block, split + i))}
    </>
  );
}

/* ----------------------------- Small card (related) ----------------------- */

const formatDate = (iso: string) => formatArticleDate(iso);

function RelatedCard({ article }: { article: Article }) {
  return (
    <Link
      to={"/articles/$slug" as any}
      params={{ slug: article.slug } as any}
      className="group flex flex-col overflow-hidden rounded-card border border-hairline bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)]"
    >
      <CardImage article={article} />
      <div className="flex flex-1 flex-col p-5">
        <span className="inline-block self-start rounded-pill bg-ink-05 px-3 py-1 eyebrow text-ink-60">
          {article.category}
        </span>
        <h3 className="mt-3 text-lead tracking-body text-ink">{articleDisplayTitle(article)}</h3>
        <div className="mt-auto flex items-center gap-3 pt-4 text-label text-ink-60">
          <span className="flex items-center gap-1">
            <Clock className="size-3" aria-hidden />
            {readingMinutes(article)} min read
          </span>
          <span>·</span>
          <ArticleCardDate article={article} />
        </div>
      </div>
    </Link>
  );
}

/* ----------------------------- CTA strip ---------------------------------- */

function CtaBanner() {
  return (
    <section data-surface="void" className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6 lg:px-8">
        <p className="eyebrow">Get Started</p>
        <h2 className="mt-3 text-paper">Start managing your receipts in minutes</h2>
        <p className="mx-auto mt-4 max-w-md font-sans text-body text-paper-60">
          Built for Canadian freelancers who want to stay CRA-ready without the paperwork headache.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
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

/* ----------------------------- Main page component ----------------------- */

function ArticleDetailPage() {
  const { slug } = (Route.useParams as any)() as { slug: string };
  const { now } = Route.useLoaderData() as { now: string };
  const article = getArticle(slug);

  if (!article) {
    return <ArticleNotFound now={now} />;
  }

  const related = getRelatedArticles(slug, 3);

  return (
    <main
      data-interactive-page
      className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased"
    >
      <Header />

      {/* Back link + breadcrumb */}
      <PageContainer className="pt-24 pb-6">
        <nav
          aria-label="breadcrumb"
          className="flex items-center gap-2 font-sans text-sm text-ink-60"
        >
          <Link
            to={"/articles/" as any}
            className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden />
            All articles
          </Link>
          <span aria-hidden>/</span>
          <span className="truncate font-medium text-ink-80">{article.category}</span>
        </nav>

        {article.clusterPillar && article.clusterName && (
          <p className="mt-3 font-sans text-sm text-ink-60">
            Part of the{" "}
            <Link
              to={"/articles/$slug" as any}
              params={{ slug: article.clusterPillar } as any}
              data-no-anim
              className="font-medium text-ink underline underline-offset-2 transition-[text-underline-offset] duration-150 hover:underline-offset-4"
            >
              {article.clusterName}
            </Link>{" "}
            guide
          </p>
        )}
      </PageContainer>

      <article>
        {/* Hero image: the LCP element, so eager and high priority. 21:9 from lg,
            where 16:9 at 1200px would push the H1 below the fold. */}
        <PageContainer>
          <div className="overflow-hidden rounded-card">
            <img
              src={article.image.path}
              srcSet={articleHeroSrcSet(article.image)}
              sizes={ARTICLE_WIDE_HERO_SIZES}
              alt={article.image.alt}
              width={article.image.width}
              height={article.image.height}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="aspect-video w-full object-cover lg:aspect-[21/9]"
            />
          </div>
        </PageContainer>

        {/* Article header */}
        <PageContainer as="header" className="pb-8 pt-8">
          {/* Category pill */}
          <span className="inline-block rounded-pill bg-ember px-3 py-1 eyebrow text-ink">
            {article.category}
          </span>

          {/* Title */}
          <h1 className="mt-4 text-ink">{articleDisplayTitle(article)}</h1>

          {/* Excerpt / lead */}
          <p className="mt-4 font-sans text-lead text-ink-60">{article.excerpt}</p>

          {/* Author + meta */}
          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-hairline pt-6">
            {/* Byline avatar */}
            <div className="flex size-10 shrink-0 items-center justify-center rounded-pill bg-[#fed7aa] font-display text-sm font-semibold text-[#9a3412]">
              R
            </div>
            <div className="min-w-0">
              <p className="font-sans text-sm font-semibold text-ink">{ARTICLE_BYLINE}</p>
            </div>

            <div className="ml-auto flex items-center gap-4 font-sans text-sm text-ink-60">
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden />
                {readingMinutes(article)} min read
              </span>
              <span>·</span>
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </div>
          </div>
          {article.updatedLabel && (
            <p className="mt-3 font-sans text-sm text-ink-60">
              <time dateTime={article.updatedAt}>{article.updatedLabel}</time>
            </p>
          )}
        </PageContainer>

        {/* Article body */}
        <PageContainer className="pb-16">
          <ArticleBody article={article} />
          <CorrectionLine
            lang="en"
            title={articleDisplayTitle(article)}
            path={`/articles/${article.slug}`}
            className="mb-5"
          />
        </PageContainer>

        {/* Tags */}
        <PageContainer className="pb-16">
          <div className="flex flex-wrap gap-2 border-t border-hairline pt-8">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-pill bg-ink-05 px-3 py-1 font-sans text-label font-medium text-ink-60"
              >
                {tag}
              </span>
            ))}
          </div>
        </PageContainer>
      </article>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <PageContainer>
            <h2 className="text-h3 text-ink">More guides</h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <RelatedCard key={rel.slug} article={rel} />
              ))}
            </div>
          </PageContainer>
        </section>
      )}

      {/* CTA */}
      <CtaBanner />

      <Footer region="ca" now={now} />
    </main>
  );
}
