import { Fragment, useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PageContainer } from "@/components/site/PageContainer";
import { CategoryPill, SmallCard } from "@/components/site/ArticlesSection";
import { articleDisplayTitle, type Article } from "@/lib/articles";
import type { HubLink, ResolvedPart } from "@/lib/articles.parts";
import type { Lang } from "@/lib/locales";

const HUB: Record<Lang, { articlePath: string; jump: string; contents: string; part: string }> = {
  en: { articlePath: "/articles/$slug", jump: "Article parts", contents: "Contents", part: "Part" },
  fr: {
    articlePath: "/fr/articles/$slug",
    jump: "Parties des articles",
    contents: "Table des matières",
    part: "Partie",
  },
};

/* ----------------------------- Jump buttons ------------------------------- */

/** One pill per part. Wraps on desktop; on narrow screens it is a
 * single horizontally scrollable row that bleeds to the screen edges.
 *
 * data-no-anim: the pill has its own border, so the global li link underline in
 * styles.css would draw a second line inside it on hover. The focus radius is
 * `!`-important because the global focus rule would square the pill off; the
 * row's py-1 leaves room for the 3px focus ring, which overflow would clip. */
export function PartJumpLinks({ parts, lang = "en" }: { parts: ResolvedPart[]; lang?: Lang }) {
  return (
    <nav aria-label={HUB[lang].jump} className="mt-3 -mx-4 sm:-mx-6 lg:mx-0">
      <ul className="flex snap-x gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:px-6 lg:flex-wrap lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {parts.map((part) => (
          <li key={part.id} className="shrink-0 snap-start">
            <a
              href={`#${part.id}`}
              data-no-anim
              className="inline-flex items-center gap-2 rounded-pill border border-hairline bg-white px-4 py-2 font-sans text-sm font-medium text-ink transition-colors duration-200 hover:border-ink focus-visible:rounded-pill!"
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

/* ----------------------------- Sidebar ------------------------------------ */

/**
 * The id of the part whose section is in view, or null before the observer
 * has run. Starts null on the server and on the first client render, so the
 * server HTML and hydration agree; the highlight appears after mount.
 */
function useActivePart(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = ids
      .map((id) => document.querySelector<HTMLElement>(`[data-part="${id}"]`))
      .filter((el): el is HTMLElement => el !== null);
    const visible = new Set<string>();

    // The band between the fixed header and 55% down the viewport counts as
    // "in view"; the first part (in page order) inside it wins.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = (e.target as HTMLElement).dataset.part!;
          if (e.isIntersecting) visible.add(id);
          else visible.delete(id);
        }
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: "-112px 0px -45% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function PartsSidebar({
  parts,
  active,
  lang,
}: {
  parts: ResolvedPart[];
  active: string | null;
  lang: Lang;
}) {
  const t = HUB[lang];
  return (
    <nav
      aria-label={t.contents}
      className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 [scrollbar-width:thin]"
    >
      <p className="eyebrow">{t.contents}</p>
      <ol className="mt-3 space-y-3">
        {parts.map((part) => {
          const isActive = part.id === active;
          return (
            <li
              key={part.id}
              className={`border-l-2 pl-3 transition-colors duration-200 ${
                isActive ? "border-ember" : "border-hairline"
              }`}
            >
              <a
                href={`#${part.id}`}
                aria-current={isActive ? "location" : undefined}
                data-no-anim
                className="group block font-sans text-sm font-semibold text-ink"
              >
                <span className="mr-1.5 font-mono text-nav font-normal uppercase tracking-mono text-ink-60 transition-colors duration-200 group-hover:text-ink">
                  {part.number}
                </span>
                {part.title}
              </a>
              <ul className="mt-1.5 space-y-1.5">
                {part.articles.map((a) => (
                  <li key={a.slug}>
                    <Link
                      to={t.articlePath as "/articles/$slug"}
                      params={{ slug: a.slug }}
                      data-no-anim
                      className={`block font-sans text-sm transition-colors duration-200 hover:text-ink ${
                        isActive ? "text-ink-80" : "text-ink-60"
                      }`}
                    >
                      {articleDisplayTitle(a)}
                    </Link>
                  </li>
                ))}
                {part.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      data-no-anim
                      className={`block font-sans text-sm transition-colors duration-200 hover:text-ink ${
                        isActive ? "text-ink-80" : "text-ink-60"
                      }`}
                    >
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ----------------------------- Hub ---------------------------------------- */

/**
 * The parts of an articles index: a sticky contents sidebar from lg up and a
 * card grid per part. Used by /articles and, with lang="fr" and its own
 * French card, by /fr/articles.
 */
export function ArticlesHub({
  parts,
  lang = "en",
  renderCard = (article, eager) => (
    <SmallCard article={article} basePath="/articles" eager={eager} />
  ),
}: {
  parts: ResolvedPart[];
  lang?: Lang;
  renderCard?: (article: Article, eager: boolean) => ReactNode;
}) {
  const [ids] = useState(() => parts.map((p) => p.id));
  const active = useActivePart(ids);

  return (
    <PageContainer className="pt-4 pb-6 sm:pb-8 lg:pb-10">
      <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-6">
        <aside className="hidden lg:block">
          <PartsSidebar parts={parts} active={active} lang={lang} />
        </aside>

        <div>
          {parts.map((part, partIndex) => (
            <section
              key={part.id}
              data-part={part.id}
              aria-labelledby={part.id}
              className="py-6 first:pt-2 sm:py-8 sm:first:pt-2"
            >
              <div className="mb-4">
                <p className="eyebrow">
                  {HUB[lang].part} {part.number}
                </p>
                <h2 id={part.id} className="mt-1 scroll-mt-28 text-ink">
                  {part.title}
                </h2>
                <p className="mt-2 font-sans text-body text-ink-60">{part.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {part.articles.map((a, i) => (
                  <Fragment key={a.slug}>{renderCard(a, partIndex === 0 && i === 0)}</Fragment>
                ))}
                {part.links.map((l) => (
                  <LinkCard key={l.href} link={l} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
