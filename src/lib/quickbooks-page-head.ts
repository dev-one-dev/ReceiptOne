import type { Lang } from "@/lib/locales";
import { QBO_COPY, QBO_PATHS, QBO_SEO, QBO_UPDATED } from "@/lib/quickbooks-page";
import { breadcrumbJsonLd, faqJsonLd, pageSEO, regionHreflang, webPageJsonLd } from "@/lib/seo";

/**
 * <head> of the QuickBooks integration pages: canonical, the EN/FR hreflang
 * pair with x-default (src/lib/locales.ts FRENCH_PAGES), and three JSON-LD
 * nodes: WebPage (about the SoftwareApplication of /ca or /fr, by @id),
 * BreadcrumbList and FAQPage. The FAQ strings are the ones the page renders.
 */
export function qboHead(lang: Lang) {
  const { title, description } = QBO_SEO[lang];
  const copy = QBO_COPY[lang];
  const path = QBO_PATHS[lang];
  const seo = pageSEO({ path, title, description, hreflang: regionHreflang(QBO_PATHS.en) });
  const ld = [
    webPageJsonLd({ path, name: title, description, lang, dateModified: QBO_UPDATED }),
    breadcrumbJsonLd([
      { name: lang === "fr" ? "Accueil" : "Home", path: copy.breadcrumb.homePath },
      { name: copy.breadcrumb.current, path },
    ]),
    faqJsonLd(copy.faq.items),
  ];
  return {
    meta: lang === "fr" ? [...seo.meta, { property: "og:locale", content: "fr_CA" }] : seo.meta,
    links: seo.links,
    scripts: ld.map((j) => ({ type: "application/ld+json", children: JSON.stringify(j) })),
  };
}
