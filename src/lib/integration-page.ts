import type { Lang } from "@/lib/locales";
import { appUrl } from "@/lib/external";
import { breadcrumbJsonLd, faqJsonLd, pageSEO, regionHreflang, webPageJsonLd } from "@/lib/seo";

/**
 * Shared shape of the integration pages (/ca/integrations/* and their French
 * twins): the copy files (quickbooks-page.ts, xero-page.ts,
 * freshbooks-page.ts) fill an IntegrationCopy per language, the component
 * IntegrationPage renders it, and integrationHead builds the <head>.
 */

/** A paragraph; `link` renders as an inline internal link after the text. */
export type IntegrationBlock =
  | { type: "p"; text: string; link?: { href: string; label: string } }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export interface IntegrationSection {
  id: string;
  h2: string;
  blocks: IntegrationBlock[];
}

export interface IntegrationCopy {
  /** `parent` is the integrations hub; the breadcrumb is Home > parent > current. */
  breadcrumb: {
    home: string;
    homePath: string;
    parent?: { label: string; path: string };
    current: string;
  };
  eyebrow: string;
  h1: string;
  lead: string;
  sections: IntegrationSection[];
  faq: { eyebrow: string; h2: string; items: { q: string; a: string }[] };
  related: { label: string; links: { href: string; label: string }[] };
  cta: { h2: string; body: string; button: string };
}

export type IntegrationSeo = Record<Lang, { title: string; description: string }>;

/** Sign-up link of an integration page's CTA, tagged with the page it came from. */
export function integrationCtaHref(campaign: string, lang: Lang): string {
  return `${appUrl("/signup")}?utm_source=landing&utm_medium=integration-page&utm_campaign=${campaign}&utm_content=${lang}`;
}

/**
 * <head> of an integration page: canonical, the EN/FR hreflang pair with
 * x-default (src/lib/locales.ts FRENCH_PAGES), and JSON-LD: WebPage (about the
 * SoftwareApplication of /ca or /fr, by @id), BreadcrumbList and, when the
 * page has questions, FAQPage with the strings the page renders.
 */
export function integrationHead(opts: {
  lang: Lang;
  paths: Record<Lang, string>;
  seo: IntegrationSeo;
  updated: string;
  breadcrumb: IntegrationCopy["breadcrumb"];
  faq: { q: string; a: string }[];
  /** The page's hero image, for the WebPage's primaryImageOfPage. */
  image?: { src: string; width: number; height: number };
}) {
  const { lang, paths, updated, breadcrumb, faq, image } = opts;
  const { title, description } = opts.seo[lang];
  const path = paths[lang];
  const seo = pageSEO({ path, title, description, hreflang: regionHreflang(paths.en) });
  const ld = [
    webPageJsonLd({ path, name: title, description, lang, dateModified: updated, image }),
    breadcrumbJsonLd([
      { name: lang === "fr" ? "Accueil" : "Home", path: breadcrumb.homePath },
      ...(breadcrumb.parent
        ? [{ name: breadcrumb.parent.label, path: breadcrumb.parent.path }]
        : []),
      { name: breadcrumb.current, path },
    ]),
    ...(faq.length ? [faqJsonLd(faq)] : []),
  ];
  return {
    meta: lang === "fr" ? [...seo.meta, { property: "og:locale", content: "fr_CA" }] : seo.meta,
    links: seo.links,
    scripts: ld.map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) })),
  };
}
