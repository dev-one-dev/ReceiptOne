import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Facebook, Linkedin } from "lucide-react";
import logoMark from "@/assets/figma/logo-mark.svg";
import logoWordmark from "@/assets/figma/logo-wordmark.svg";
import logoWordmarkSource from "@/assets/figma/logo-wordmark.svg?raw";
import { ROUTES, type AppRoute } from "@/lib/routes";
import { StoreBadge } from "@/components/site/StoreBadge";
import { AppQr } from "@/components/site/AppQr";
import { useLang } from "@/lib/use-lang";
import type { Lang } from "@/lib/locales";
import { openConsentSettings } from "@/lib/consent";
import { US_COMING_SOON, US_SITE_ENABLED } from "@/lib/us-site";
import { FOOTER_GRID_LG, TaxDeadlines } from "@/components/site/TaxDeadlines";

/**
 * The oversized footer wordmark reuses the logo's lettering from the same file
 * the header loads, so the two can never drift apart. Inlined (not an <img>)
 * so the fill can follow the footer's text colour via currentColor.
 * The file's viewBox is 0 0 120 24 with padding round the letters; the letters'
 * own bounding box is 7 3 106 20, so that is the viewBox here and the letters
 * touch both edges of the content box.
 */
const WORDMARK_PATH = /\sd="([^"]+)"/.exec(logoWordmarkSource)?.[1] ?? "";
const WORDMARK_VIEWBOX = "7 3 106 20";

type FooterProps = {
  region?: "ca" | "us";
  /**
   * The server's clock (ISO) from the route loader. /ca and /fr pass it to
   * show the upcoming CRA deadlines; without it (or on /us) there is no strip.
   */
  now?: string;
  /**
   * The partner trademark notice, on pages that show the QuickBooks, Xero and
   * FreshBooks logos (/ca, /fr, the integrations hub and pages). Off on /us.
   */
  trademarks?: boolean;
};

/*
 * Owners checked 2026-12-21: Intuit Inc. (intuit.com/legal/trademark), Xero
 * Limited (xero.com media page; USPTO XERO registrations), 2ndSite Inc.
 * (FreshBooks terms of service: "2NDSITE Inc."; FRESHBOOKS registrations),
 * Telegram FZ-LLC (CIPO TELEGRAM no. 1675027, registered owner).
 */
const TRADEMARK_NOTICE: Record<Lang, string> = {
  en: "QuickBooks and Intuit are trademarks of Intuit Inc. Xero is a trademark of Xero Limited. FreshBooks is a trademark of 2ndSite Inc. Telegram is a trademark of Telegram FZ-LLC. ReceiptOne is not affiliated with, endorsed by or sponsored by these companies.",
  fr: "QuickBooks et Intuit sont des marques de commerce d'Intuit Inc. Xero est une marque de commerce de Xero Limited. FreshBooks est une marque de commerce de 2ndSite Inc. Telegram est une marque de commerce de Telegram FZ-LLC. ReceiptOne n'est pas affiliée à ces sociétés, et n'est ni approuvée ni commanditée par elles.",
};

/**
 * `en` marks a link from a French page to a page that is still English-only:
 * it gets hrefLang="en" and a visible "(en anglais)",
 * so a French reader is not dropped into English without warning.
 */
type FooterLink = { label: string; href: string; en?: boolean };

const EN_ONLY = " (en anglais)";

function productLinks(region: "ca" | "us", lang: Lang): FooterLink[] {
  if (lang === "fr")
    return [
      { label: "Comment ça marche", href: "#how-it-works" },
      { label: "Avantages", href: "#benefits" },
      { label: "Tarifs", href: "#pricing" },
      { label: "Intégrations", href: "/fr/integrations" },
      { label: "Pour les comptables", href: "/fr/comptables" },
      { label: "Pour les chauffeurs", href: "/fr/chauffeurs" },
      { label: "Nouveautés", href: "/fr/roadmap" },
      { label: "Articles", href: "/fr/articles" },
      { label: "Centre d'aide", href: "/fr/faq" },
      { label: "Nous joindre", href: "/fr/contact" },
    ];
  if (region === "us" && !US_SITE_ENABLED)
    return [
      { label: "Articles", href: "/us/articles" },
      { label: "Help Center", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ];
  const prefix = region === "us" ? "/us" : "";
  return [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Benefits", href: "#benefits" },
    { label: "Pricing", href: "#pricing" },
    { label: "What's new", href: "/roadmap" },
    ...(region === "ca"
      ? [
          { label: "Integrations", href: "/ca/integrations" },
          { label: "For drivers", href: "/ca/drivers" },
          { label: "For accountants", href: "/ca/accountants" },
        ]
      : []),
    { label: "Articles", href: `${prefix}/articles` },
    { label: "Help Center", href: `${prefix}/faq` },
    { label: "Contact", href: `${prefix}/contact` },
  ];
}

// Cross-origin: the web app owns auth. Plain anchors, same tab.
const ACCOUNT_LINKS: Record<Lang, FooterLink[]> = {
  en: [
    { label: "Log in", href: ROUTES.login },
    { label: "Sign up", href: ROUTES.signup },
  ],
  // The portal's own fr labels (authPage.loginTitle / signupTitle).
  fr: [
    { label: "Se connecter", href: ROUTES.login },
    { label: "S'inscrire", href: ROUTES.signup },
  ],
};

const LEGAL_LINKS: Record<Lang, { label: string; href: AppRoute; en?: boolean }[]> = {
  en: [
    { label: "Terms of Use", href: ROUTES.terms },
    { label: "Privacy Policy", href: ROUTES.privacy },
  ],
  fr: [
    { label: "Conditions d'utilisation", href: ROUTES.frTerms },
    { label: "Politique de confidentialité", href: ROUTES.frPrivacy },
  ],
};

const FOOTER_COPY: Record<Lang, Record<string, string>> = {
  en: {
    backToTop: "Back to top",
    product: "Product",
    account: "Account",
    legal: "Legal",
    rights: "All rights reserved.",
    cookieSettings: "Cookie settings",
  },
  fr: {
    backToTop: "Retour en haut",
    product: "Produit",
    account: "Compte",
    legal: "Juridique",
    rights: "Tous droits réservés.",
    cookieSettings: "Paramètres des témoins",
  },
};

const SOCIAL = [
  { Icon: XIcon, label: "X", href: "https://x.com/receiptone" },
  { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/receiptone" },
  { Icon: Facebook, label: "Facebook", href: "https://facebook.com/receiptone" },
];

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Matches Header.tsx's scrollTo() -- same mobile/desktop offset and the same
// find-on-page-else-navigate-with-hash fallback, so a "How It Works"/"Benefits"/
// "Pricing" click behaves identically whether it's clicked from the header or
// the footer, and whether or not those sections exist on the current page.
const scrollOffset = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches ? 88 : 104;

/**
 * The copyright year. The server renders the year of its own clock in Eastern
 * time; the visitor's clock then corrects it, so a page cached before midnight
 * on December 31 still changes to the new year by itself.
 */
function CurrentYear({ now }: { now?: string }) {
  const [year, setYear] = useState(() =>
    new Intl.DateTimeFormat("en-CA", { year: "numeric", timeZone: "America/Toronto" }).format(
      now ? new Date(now) : new Date(),
    ),
  );
  useEffect(() => setYear(String(new Date().getFullYear())), []);
  return <span suppressHydrationWarning>{year}</span>;
}

export function Footer({ region = "ca", now, trademarks = false }: FooterProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const lang: Lang = useLang() === "fr" && region === "ca" ? "fr" : "en";
  const t = FOOTER_COPY[lang];
  // The US site is on hold: no sign-up, store badges or QR code (src/lib/us-site.ts).
  const onHold = region === "us" && !US_SITE_ENABLED;
  const accountLinks = onHold
    ? ACCOUNT_LINKS[lang].filter(({ href }) => href !== ROUTES.signup)
    : ACCOUNT_LINKS[lang];
  // Taller tap targets on phones (/us keeps its own spacing).
  const tap = region === "us" ? "" : "max-sm:inline-block max-sm:py-1";
  const home = region === "us" ? "/us" : lang === "fr" ? "/fr" : "/ca";
  const tagline = onHold
    ? US_COMING_SOON
    : region === "us"
      ? "Snap a receipt, get an IRS-ready report. For US freelancers and contractors who'd rather work than do paperwork."
      : lang === "fr"
        ? "Un reçu photographié, un rapport prêt pour l'ARC. Pour les travailleurs autonomes et les contractuels du Canada qui préfèrent travailler plutôt que remplir des papiers."
        : "Snap a receipt, get a CRA-ready report. For Canadian freelancers and contractors who'd rather work than do paperwork.";

  const scrollToSection = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - scrollOffset();
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      navigate({ to: home as any, hash: id });
    }
  };

  return (
    <footer data-surface="void" data-cta-location="footer" className="w-full bg-ink text-paper">
      <div className="mx-auto max-w-[1200px] px-4 pt-8 pb-4 sm:px-6 lg:px-8 lg:pt-10">
        {/* Main grid */}
        {/* At lg: the 6-column grid the deadline strip below shares (FOOTER_GRID_LG). */}
        <div className={`grid gap-6 ${FOOTER_GRID_LG}`}>
          {/* Brand column */}
          <div className="lg:col-span-1">
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-2.5 focus-visible:outline-none"
              aria-label={t.backToTop}
            >
              <img
                src={logoMark}
                alt="ReceiptOne logo"
                width={40}
                height={40}
                className="size-8 shrink-0"
              />
              <img
                src={logoWordmark}
                alt="ReceiptOne"
                width={120}
                height={24}
                className="h-5 w-auto shrink-0 brightness-0 invert"
              />
            </button>

            <p className="mt-3 text-sm text-paper-60">{tagline}</p>

            {/* Social */}
            <div className="mt-4 flex items-center gap-4">
              {SOCIAL.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-pill border border-hairline-void text-paper-40 transition-colors hover:border-paper-40 hover:text-paper"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>

            {/* App download (QR + store badges), lg and up only; stays inside
                the brand column. */}
            {!onHold && <AppQr lang={lang} region={region} variant="dark" className="mt-4" />}
          </div>

          {/* Nav columns: 3 across below lg. At lg, a subgrid on columns 2-6 with
              PRODUCT, ACCOUNT and LEGAL in columns 2, 4 and 6, over the 1st, 3rd
              and 5th deadline of the strip. */}
          <div className="grid grid-cols-3 gap-4 lg:col-span-5 lg:grid-cols-subgrid lg:gap-x-6">
            {/* Product */}
            <div className="lg:col-start-1">
              <p className="eyebrow">{t.product}</p>
              <ul className="mt-2 space-y-1.5">
                {productLinks(region, lang).map(({ label, href, en }) => {
                  const isHashLink = href.startsWith("#");
                  return (
                    <li key={label}>
                      <a
                        // /ca#pricing, not #pricing: the section is on the landing page.
                        href={isHashLink && region === "ca" ? `${home}${href}` : href}
                        hrefLang={en ? "en" : undefined}
                        onClick={isHashLink ? scrollToSection(href.slice(1)) : undefined}
                        className={`font-sans text-sm text-paper-60 transition-colors hover:text-paper ${tap}`}
                      >
                        {label}
                        {en && EN_ONLY}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Company */}
            <div className="lg:col-start-3">
              <p className="eyebrow">{t.account}</p>
              <ul className="mt-2 space-y-1.5">
                {accountLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className={`font-sans text-sm text-paper-60 transition-colors hover:text-paper ${tap}`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className="lg:col-start-5">
              <p className="eyebrow">{t.legal}</p>
              <ul className="mt-2 space-y-1.5">
                {LEGAL_LINKS[lang].map(({ label, href, en }) => (
                  <li key={label}>
                    <Link
                      to={href}
                      hrefLang={en ? "en" : undefined}
                      className={`font-sans text-sm text-paper-60 transition-colors hover:text-paper ${tap}`}
                    >
                      {label}
                      {en && EN_ONLY}
                    </Link>
                  </li>
                ))}
                <li>
                  {/* Reopens the consent banner; an action, so a button. */}
                  <button
                    type="button"
                    onClick={openConsentSettings}
                    className={`text-left font-sans text-sm text-paper-60 transition-colors hover:text-paper ${tap}`}
                  >
                    {t.cookieSettings}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Upcoming CRA deadlines (/ca and /fr landing pages only) */}
        {now && region === "ca" && <TaxDeadlines lang={lang} now={now} pathname={pathname} />}

        {/* Store badges below lg — one row, left-aligned. At lg and up the
            badges live in the brand column's app block (AppQr) instead. */}
        {!onHold && (
          <div className="mt-6 flex items-center gap-2 lg:hidden">
            <StoreBadge platform="apple" region={region} variant="dark" size="sm" />
            <StoreBadge platform="google" region={region} variant="dark" size="sm" />
          </div>
        )}

        {/* Oversized wordmark — decorative; the logo above is the accessible name.
            The logo's own lettering at 100% of the content box, so it spans the
            same edges as the columns. "ReceiptOne" in every language. */}
        <svg
          viewBox={WORDMARK_VIEWBOX}
          aria-hidden="true"
          focusable="false"
          className="mt-6 block h-auto w-full text-paper"
        >
          <path fill="currentColor" d={WORDMARK_PATH} />
        </svg>

        {/* Bottom bar */}
        <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-hairline-void pt-4 sm:flex-row">
          <p className="font-sans text-sm text-paper-60">
            &copy; <CurrentYear now={now} /> ReceiptOne. {t.rights}
          </p>
          <div className="flex items-center gap-4">
            {LEGAL_LINKS[lang].map(({ label, href, en }) => (
              <Link
                key={label}
                to={href}
                hrefLang={en ? "en" : undefined}
                className={`font-sans text-sm text-paper-60 transition-colors hover:text-paper-80 ${tap}`}
              >
                {label}
                {en && EN_ONLY}
              </Link>
            ))}
          </div>
        </div>
        {trademarks && region === "ca" && (
          <p className="mt-2 text-center font-sans text-sm text-paper-60 sm:text-left">
            {TRADEMARK_NOTICE[lang]}
          </p>
        )}
      </div>
    </footer>
  );
}
