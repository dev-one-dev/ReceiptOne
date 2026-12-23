import type { AppRoute } from "@/lib/routes";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { PageContainer } from "@/components/site/PageContainer";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import { StickyMobileCta } from "@/components/site/StickyMobileCta";
import { Footer } from "@/components/site/Footer";
import { InternalLink } from "@/components/site/IntegrationPage";
import { BrandLogo } from "@/components/site/BrandLogo";
import { brandFromHref, XERO_HUB_INSET } from "@/lib/brand-logos";
import type { Lang } from "@/lib/locales";
import { HUB_COPY, hubCtaHref, type HubCard } from "@/lib/integrations-hub";

const CARD = "rounded-card border border-hairline bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]";
const CARD_HOVER =
  "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)]";
const CARD_LINK =
  "group mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-medium text-ink";

function Facts({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-1.5">
      {items.map((f) => (
        <li key={f} className="flex gap-2">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ink-40" aria-hidden />
          <span className="text-sm text-ink-80">{f}</span>
        </li>
      ))}
    </ul>
  );
}

function CardLogo({ card }: { card: HubCard }) {
  const brand = brandFromHref(card.href);
  if (!brand) return null;
  return (
    <BrandLogo brand={brand} className={brand === "xero" ? `mb-4 ${XERO_HUB_INSET}` : "mb-4"} />
  );
}

function CardLink({ card }: { card: HubCard }) {
  return (
    <InternalLink href={card.href} className={CARD_LINK}>
      {card.linkLabel}
      <ArrowRight
        className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden
      />
    </InternalLink>
  );
}

function SectionHeader({ id, eyebrow, h2 }: { id: string; eyebrow: string; h2: string }) {
  return (
    <div className="mb-4">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-1 text-ink">
        {h2}
      </h2>
    </div>
  );
}

/**
 * /ca/integrations and /fr/integrations: a card per accounting integration
 * (each linking to its page), the Telegram bot, how sending works, FAQ and
 * the trial CTA. Copy and FAQPage JSON-LD come from src/lib/integrations-hub.ts.
 */
export function IntegrationsHubPage({ lang, now }: { lang: Lang; now: string }) {
  const t = HUB_COPY[lang];
  const tg = t.telegram.card;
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
          <span aria-current="page" className="truncate font-medium text-ink-80">
            {t.breadcrumb.current}
          </span>
        </nav>
        <p className="eyebrow mt-4">{t.eyebrow}</p>
        <h1 className="mt-1 text-ink">{t.h1}</h1>
        <p className="mt-3 text-lead text-ink-60">{t.lead}</p>
        {/* data-hero-cta: the sticky phone bar waits until this has scrolled off. */}
        <div
          data-hero-cta
          data-cta-location="hero"
          className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <PrimaryCta href={hubCtaHref(lang)}>{t.cta.button}</PrimaryCta>
        </div>
      </PageContainer>

      {/* Accounting integrations */}
      <PageContainer
        as="section"
        aria-labelledby="hub-accounting"
        className="py-6 sm:py-8 lg:py-10"
      >
        <SectionHeader id="hub-accounting" eyebrow={t.accounting.eyebrow} h2={t.accounting.h2} />
        <ul className="grid gap-3 md:grid-cols-3">
          {t.accounting.cards.map((c) => (
            <li key={c.href} className={`flex flex-col ${CARD} ${CARD_HOVER} p-4 sm:p-5`}>
              <CardLogo card={c} />
              <h3 className="text-lead tracking-body text-ink">{c.name}</h3>
              <p className="mt-1.5 text-body text-ink-60">{c.text}</p>
              <Facts items={c.facts} />
              <CardLink card={c} />
            </li>
          ))}
        </ul>
      </PageContainer>

      {/* Telegram */}
      <PageContainer as="section" aria-labelledby="hub-telegram" className="py-6 sm:py-8 lg:py-10">
        <SectionHeader id="hub-telegram" eyebrow={t.telegram.eyebrow} h2={t.telegram.h2} />
        <div className={`flex flex-col gap-3 ${CARD} p-4 sm:p-5 md:flex-row md:gap-6`}>
          <div className="flex flex-col md:flex-1">
            <CardLogo card={tg} />
            <h3 className="text-lead tracking-body text-ink">{tg.name}</h3>
            <p className="mt-1.5 text-body text-ink-60">{tg.text}</p>
            <CardLink card={tg} />
          </div>
          <div className="md:w-1/3">
            <Facts items={tg.facts} />
          </div>
        </div>
      </PageContainer>

      {/* How sending works */}
      <PageContainer as="section" aria-labelledby="hub-how" className="py-6 sm:py-8 lg:py-10">
        <SectionHeader id="hub-how" eyebrow={t.how.eyebrow} h2={t.how.h2} />
        <ul className="space-y-3">
          {t.how.items.map((item) => (
            <li key={item} className="flex gap-3">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ink-40" aria-hidden />
              <span className="text-body text-ink-80">{item}</span>
            </li>
          ))}
        </ul>
      </PageContainer>

      {/* FAQ: the same strings as the FAQPage JSON-LD in the route head */}
      <PageContainer as="section" aria-labelledby="hub-faq" className="py-6 sm:py-8 lg:py-10">
        <SectionHeader id="hub-faq" eyebrow={t.faq.eyebrow} h2={t.faq.h2} />
        <div className="grid gap-3 md:grid-cols-2">
          {t.faq.items.map((item) => (
            <div key={item.q} className={`${CARD} p-4 sm:p-5`}>
              <h3 className="text-lead tracking-body text-ink">{item.q}</h3>
              <p className="mt-1.5 text-body text-ink-60">{item.a}</p>
            </div>
          ))}
        </div>

        <nav aria-label={t.related.label} className="mt-6">
          <p className="eyebrow">{t.related.label}</p>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {t.related.links.map((l) => (
              <li key={l.href}>
                <InternalLink
                  href={l.href}
                  className={`group flex h-full items-center justify-between gap-3 ${CARD} ${CARD_HOVER} p-3 text-body text-ink`}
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

      <StickyMobileCta lang={lang} href={hubCtaHref(lang)} />

      {/* CTA: dark strip */}
      <section data-cta-location="final_cta" className="w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div
          data-surface="void"
          className="mx-auto w-full max-w-[1200px] rounded-card bg-ink px-6 py-6 text-center sm:px-10 sm:py-8"
        >
          <h2 className="mx-auto max-w-3xl text-paper">{t.cta.h2}</h2>
          <p className="mx-auto mt-2 max-w-2xl text-body text-paper-80">{t.cta.body}</p>
          <div className="mt-4 flex justify-center">
            <PrimaryCta href={hubCtaHref(lang)} surface="void">
              {t.cta.button}
            </PrimaryCta>
          </div>
        </div>
      </section>

      <Footer region="ca" now={now} trademarks />
    </main>
  );
}
