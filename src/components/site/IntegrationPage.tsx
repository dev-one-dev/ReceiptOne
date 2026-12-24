import type { AppRoute } from "@/lib/routes";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { PageContainer } from "@/components/site/PageContainer";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import { StickyMobileCta } from "@/components/site/StickyMobileCta";
import { Footer } from "@/components/site/Footer";
import type { Lang } from "@/lib/locales";
import { BrandLogo } from "@/components/site/BrandLogo";
import type { Brand } from "@/lib/brand-logos";
import type { IntegrationBlock, IntegrationCopy } from "@/lib/integration-page";

const CARD = "rounded-card border border-hairline bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]";
const LINK =
  "font-medium text-ink underline underline-offset-2 transition-[text-underline-offset] duration-150 hover:underline-offset-4";

/**
 * Internal links: a router Link for a plain path, an <a> for one with a hash
 * (the router would drop the scroll target on a same-origin jump otherwise).
 * data-no-anim: every caller styles its own hover (an underline, a card), so
 * the global li/p link underline in styles.css would draw a second line.
 */
export function InternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (href.includes("#"))
    return (
      <a href={href} data-no-anim className={className}>
        {children}
      </a>
    );
  return (
    <Link to={href as AppRoute} data-no-anim className={className}>
      {children}
    </Link>
  );
}

function Block({ block }: { block: IntegrationBlock }) {
  if (block.type === "p")
    return (
      <p className="mb-5 text-body text-ink-80">
        {block.text}
        {block.link && (
          <>
            {" "}
            <InternalLink href={block.link.href} className={LINK}>
              {block.link.label}
            </InternalLink>
          </>
        )}
      </p>
    );
  if (block.type === "ul")
    return (
      <ul className="mb-5 space-y-3">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ink-40" aria-hidden />
            <span className="text-body text-ink-80">{item}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <ol className="mb-5 space-y-3">
      {block.items.map((item, i) => (
        <li key={item} className="flex gap-3">
          <span
            className="flex size-6 shrink-0 items-center justify-center rounded-pill bg-ink font-mono text-nav text-paper"
            aria-hidden
          >
            {i + 1}
          </span>
          <span className="text-body text-ink-80">{item}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * One integration page (/ca/integrations/* and the French twins). The copy
 * and the FAQPage JSON-LD come from the same IntegrationCopy (see
 * src/lib/integration-page.ts). PageContainer width throughout, interior spacing.
 * `faqId` is the FAQ heading's id; `ctaHref` the trial link of the CTA;
 * `brand` the partner logo above the eyebrow; `heroMedia` the HeroPhoto under
 * the lead. The accountants page uses the same layout with `heroActions` between them,
 * `children` before the FAQ and its own `stickyCta` on the phone bar (the trial
 * link everywhere else).
 */
export function IntegrationPage({
  lang,
  now,
  copy: t,
  faqId,
  ctaHref,
  brand,
  heroActions,
  heroMedia,
  stickyCta,
  children,
}: {
  lang: Lang;
  now: string;
  copy: IntegrationCopy;
  faqId: string;
  ctaHref: string;
  brand?: Brand;
  heroActions?: React.ReactNode;
  heroMedia?: React.ReactNode;
  stickyCta?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <main
      data-interactive-page
      className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased"
    >
      <Header />

      {/* Breadcrumb + hero */}
      <PageContainer as="section" className="pt-24 pb-4 lg:pt-28">
        <nav
          aria-label={lang === "fr" ? "Fil d'Ariane" : "Breadcrumb"}
          className="mb-2 flex items-center gap-2 text-sm text-ink-60"
        >
          <Link
            to={t.breadcrumb.homePath as AppRoute}
            className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {t.breadcrumb.home}
          </Link>
          <span aria-hidden>/</span>
          {t.breadcrumb.parent && (
            <>
              <Link
                to={t.breadcrumb.parent.path as AppRoute}
                className="transition-colors duration-150 hover:text-ink"
              >
                {t.breadcrumb.parent.label}
              </Link>
              <span aria-hidden>/</span>
            </>
          )}
          <span aria-current="page" className="truncate font-medium text-ink-80">
            {t.breadcrumb.current}
          </span>
        </nav>
        {brand && <BrandLogo brand={brand} eager className="mt-4" />}
        <p className="eyebrow mt-4">{t.eyebrow}</p>
        <h1 className="mt-1 text-ink">{t.h1}</h1>
        <p className="mt-3 text-lead text-ink-60">{t.lead}</p>
        {heroActions}
        {heroMedia}
      </PageContainer>

      {/* Body */}
      <PageContainer as="article" className="py-6 sm:py-8">
        {t.sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-h`}
            className="mt-10 scroll-mt-28 first:mt-0"
          >
            <h2 id={`${s.id}-h`} className="mb-4 text-h3 text-ink">
              {s.h2}
            </h2>
            {s.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </section>
        ))}
      </PageContainer>

      {children}

      {/* FAQ: the same strings as the FAQPage JSON-LD in the route head */}
      <PageContainer as="section" aria-labelledby={faqId} className="py-6 sm:py-8">
        <div className="mb-4">
          <p className="eyebrow">{t.faq.eyebrow}</p>
          <h2 id={faqId} className="mt-1 text-ink">
            {t.faq.h2}
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {t.faq.items.map((item) => (
            <div key={item.q} className={`${CARD} p-4 sm:p-5`}>
              <h3 className="text-lead tracking-body text-ink">{item.q}</h3>
              <p className="mt-1.5 text-body text-ink-60">{item.a}</p>
            </div>
          ))}
        </div>

        {/* Related pages */}
        <nav aria-label={t.related.label} className="mt-6">
          <p className="eyebrow">{t.related.label}</p>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {t.related.links.map((l) => (
              <li key={l.href}>
                <InternalLink
                  href={l.href}
                  className={`group flex h-full items-center justify-between gap-3 ${CARD} p-3 text-body text-ink transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)]`}
                >
                  {l.label}
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden
                  />
                </InternalLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageContainer>

      <StickyMobileCta lang={lang} href={stickyCta?.href ?? ctaHref} label={stickyCta?.label} />

      {/* CTA: dark strip */}
      <section data-cta-location="final_cta" className="w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div
          data-surface="void"
          className="mx-auto w-full max-w-[1200px] rounded-card bg-ink px-6 py-6 text-center sm:px-10 sm:py-8"
        >
          <h2 className="mx-auto max-w-3xl text-paper">{t.cta.h2}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-body text-paper-80">{t.cta.body}</p>
          <div className="mt-4 flex justify-center">
            <PrimaryCta href={ctaHref} surface="void">
              {t.cta.button}
            </PrimaryCta>
          </div>
        </div>
      </section>

      <Footer region="ca" now={now} trademarks />
    </main>
  );
}
