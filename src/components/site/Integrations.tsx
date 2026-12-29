import type { AppRoute } from "@/lib/routes";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/use-lang";
import { BrandLogo } from "@/components/site/BrandLogo";
import { brandFromHref } from "@/lib/brand-logos";

/*
 * The accounting integrations, between NotAll and Testimonials on /ca and /fr.
 * Checked against the web portal's functions/src/{quickbooks,xero,freshbooks}
 * (2026-12-21): receipts go one way, ReceiptOne to the accounting app, with the
 * file attached; connecting and sending need an active trial or subscription
 * (requireActiveAccess), which the footnote says as "every plan and the free
 * trial". Each card carries the partner's logo (BrandLogo). Plaid and
 * Wealthsimple are not live and are not named here.
 *
 * Each card shows the brand's logo (see BrandLogo) and links to the integration's page (/ca/integrations/* or
 * /fr/integrations/*), and the footnote to the integrations hub.
 */

type Card = { title: string; desc: string; page: { href: string; label: string } };

const COPY = {
  en: {
    eyebrow: "Integrations",
    heading: "Send receipts to QuickBooks, Xero or FreshBooks",
    cards: [
      {
        title: "QuickBooks Online",
        desc: "Each receipt becomes an expense or a bill with its photo, GST/HST goes on the right tax code, and your accounts and vendors come back into ReceiptOne.",
        page: {
          href: "/ca/integrations/quickbooks",
          label: "How the QuickBooks integration works",
        },
      },
      {
        title: "Xero",
        desc: "Receipts go in as Spend Money or bills, with the file attached, on your own accounts and tax rates.",
        page: { href: "/ca/integrations/xero", label: "How the Xero integration works" },
      },
      {
        title: "FreshBooks",
        desc: "Receipts become expenses with the file and the receipt's taxes, filed under your own categories.",
        page: {
          href: "/ca/integrations/freshbooks",
          label: "How the FreshBooks integration works",
        },
      },
    ] satisfies Card[],
    hub: { href: "/ca/integrations", label: "See all integrations" },
    footnote:
      "Connect under Integrations in the web app. Included in every plan and in the free trial.",
  },
  fr: {
    eyebrow: "Intégrations",
    heading: "Envoyez vos reçus vers QuickBooks, Xero ou FreshBooks",
    cards: [
      {
        title: "QuickBooks Online",
        desc: "Chaque reçu devient une dépense ou une facture à payer avec sa photo, la TPS/TVH va sous le bon code de taxe, et vos comptes et fournisseurs reviennent dans ReceiptOne.",
        page: {
          href: "/fr/integrations/quickbooks",
          label: "Comment fonctionne l'intégration QuickBooks",
        },
      },
      {
        title: "Xero",
        desc: "Les reçus arrivent en dépenses payées (Spend Money) ou en factures à payer, avec le fichier joint, selon vos comptes et vos taux de taxe.",
        page: { href: "/fr/integrations/xero", label: "Comment fonctionne l'intégration Xero" },
      },
      {
        title: "FreshBooks",
        desc: "Les reçus deviennent des dépenses avec le fichier et les taxes du reçu, classées dans vos propres catégories.",
        page: {
          href: "/fr/integrations/freshbooks",
          label: "Comment fonctionne l'intégration FreshBooks",
        },
      },
    ] satisfies Card[],
    hub: { href: "/fr/integrations", label: "Voir toutes les intégrations" },
    footnote:
      "Connectez votre logiciel sous Intégrations dans l'application Web. Inclus dans tous les forfaits et pendant l'essai gratuit.",
  },
} as const;

/*
 * Card links match the other landing cards (ArticlesSection's "Read article"):
 * no underline, the arrow nudges on hover. data-no-anim opts them out of the
 * global li/p link underline in styles.css, which otherwise stacked a second
 * line under the text.
 */
const CARD_LINK =
  "group mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-ink";
const ARROW = "size-4 transition-transform duration-200 group-hover:translate-x-1";

export function Integrations() {
  const t = COPY[useLang() === "fr" ? "fr" : "en"];
  return (
    <section
      id="integrations"
      className="w-full scroll-mt-28 px-4 pt-4 pb-4 sm:px-6 sm:pt-6 sm:pb-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="mt-2 text-ink">{t.heading}</h2>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {(t.cards as readonly Card[]).map((c) => {
            const brand = brandFromHref(c.page.href);
            return (
              <li
                key={c.title}
                className="flex flex-col rounded-card border border-hairline bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)] sm:p-8"
              >
                {brand && <BrandLogo brand={brand} className="mb-4" />}
                <h3 className="text-lead tracking-body text-ink">{c.title}</h3>
                <p className="mt-3 text-sm text-ink-60">{c.desc}</p>
                <Link to={c.page.href as AppRoute} data-no-anim className={CARD_LINK}>
                  {c.page.label}
                  <ArrowRight className={ARROW} aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-center text-sm text-ink-60">{t.footnote}</p>
        <p className="mt-2 text-center">
          <Link to={t.hub.href as AppRoute} data-no-anim className={`${CARD_LINK} pt-0`}>
            {t.hub.label}
            <ArrowRight className={ARROW} aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}
