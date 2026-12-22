import { Link } from "@tanstack/react-router";
import { PageContainer } from "@/components/site/PageContainer";
import { CategoryPill, SmallCard } from "@/components/site/ArticlesSection";
import type { HubLink, ResolvedPart } from "@/lib/articles.parts";

/* ----------------------------- Jump buttons ------------------------------- */

/** One pill per part. Wraps on desktop; on narrow screens it is a
 * single horizontally scrollable row that bleeds to the screen edges. */
export function PartJumpLinks({ parts }: { parts: ResolvedPart[] }) {
  return (
    <nav aria-label="Article parts" className="mt-4 -mx-4 sm:-mx-6 lg:mx-0">
      <ul className="flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:px-6 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {parts.map((part) => (
          <li key={part.id} className="shrink-0 snap-start">
            <a
              href={`#${part.id}`}
              className="inline-flex items-center gap-2 rounded-pill border border-hairline bg-white px-4 py-2 font-sans text-sm font-medium text-ink transition-colors duration-200 hover:border-ink"
            >
              <span className="font-mono text-nav font-normal uppercase tracking-mono text-ink-60">
                {part.number}
              </span>
              {part.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ----------------------------- Link card ---------------------------------- */

/** A card for a site page, styled like an article card: its own self-hosted
 * 16:9 photo, lazy-loaded, so rows stay aligned with the article cards. */
function LinkCard({ link }: { link: HubLink }) {
  return (
    <Link
      to={link.href}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-hairline bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)]"
    >
      <div className="overflow-hidden">
        <img
          src={link.image.path}
          alt={link.image.alt}
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-3">
        <CategoryPill label={link.category} />
        <h3 className="mt-1.5 text-lead tracking-body text-ink">{link.title}</h3>
        <p className="mt-auto pt-2 text-label text-ink-60">{link.excerpt}</p>
      </div>
    </Link>
  );
}

/* ----------------------------- Hub ---------------------------------------- */

export function ArticlesHub({ parts }: { parts: ResolvedPart[] }) {
  return (
    <PageContainer className="pt-4 pb-6 sm:pb-8 lg:pb-10">
      {parts.map((part, partIndex) => (
        <section
          key={part.id}
          data-part={part.id}
          aria-labelledby={part.id}
          className="py-6 first:pt-2 sm:py-8 sm:first:pt-2"
        >
          <div className="mb-4">
            <p className="eyebrow">Part {part.number}</p>
            <h2 id={part.id} className="mt-1 scroll-mt-28 text-ink">
              {part.title}
            </h2>
            <p className="mt-2 font-sans text-body text-ink-60">{part.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {part.articles.map((a, i) => (
              <SmallCard
                key={a.slug}
                article={a}
                basePath="/articles"
                eager={partIndex === 0 && i === 0}
              />
            ))}
            {part.links.map((l) => (
              <LinkCard key={l.href} link={l} />
            ))}
          </div>
        </section>
      ))}
    </PageContainer>
  );
}
