/**
 * SEO helpers for ReceiptOne.
 *
 * Centralized site URL + meta/JSON-LD builders so every route stays in sync
 * (canonicals, hreflang, OG, structured data).
 */
import { SITE_URL as EXTERNAL_SITE_URL, siteUrl } from "@/lib/external";
import { CA_FEATURES_SCHEMA, CA_FEATURES_SCHEMA_FR, getPlans, type Plan } from "@/lib/pricing";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/stores";
import { hreflangAlternates, type Lang } from "@/lib/locales";
import { FAQ_VIDEO_UPLOAD_DATE, isoDuration, type FaqVideo } from "@/lib/faq-videos";

export const SITE_URL = EXTERNAL_SITE_URL;
export const SITE_NAME = "ReceiptOne";
// 1200x630 social card rendered by scripts/generate-og-image.mjs (npm run og).
// Bump OG_IMAGE_VERSION whenever public/og-image.png changes so social
// platforms refetch it instead of serving their cached copy.
const OG_IMAGE_VERSION = "2";
export const DEFAULT_OG_IMAGE = siteUrl(`/og-image.png?v=${OG_IMAGE_VERSION}`);

export const url = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

type MetaEntry =
  { title: string } | { name: string; content: string } | { property: string; content: string };

type LinkEntry = { rel: string; href: string; hrefLang?: string };

export type PageSEOInput = {
  path: string; // e.g. "/us"
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  hreflang?: { hrefLang: string; href: string }[];
  noIndex?: boolean;
};

export function pageSEO(input: PageSEOInput): {
  meta: MetaEntry[];
  links: LinkEntry[];
} {
  const ogTitle = input.ogTitle ?? input.title;
  const ogDescription = input.ogDescription ?? input.description;
  const ogImage = input.ogImage ?? DEFAULT_OG_IMAGE;
  const canonical = url(input.path);

  const meta: MetaEntry[] = [
    { title: input.title },
    { name: "description", content: input.description },
    { property: "og:title", content: ogTitle },
    { property: "og:description", content: ogDescription },
    { property: "og:type", content: input.ogType ?? "website" },
    { property: "og:url", content: canonical },
    { property: "og:image", content: ogImage },
    { property: "og:site_name", content: SITE_NAME },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: ogTitle },
    { name: "twitter:description", content: ogDescription },
    { name: "twitter:image", content: ogImage },
  ];
  if (input.noIndex) meta.push({ name: "robots", content: "noindex,nofollow" });

  const links: LinkEntry[] = [{ rel: "canonical", href: canonical }];
  for (const h of input.hreflang ?? []) {
    links.push({ rel: "alternate", hrefLang: h.hrefLang, href: h.href });
  }
  return { meta, links };
}

/* ------------------------------ JSON-LD --------------------------------- */

/** 512x512 PNG of the logo mark (scripts/generate-logo.mjs). */
export const LOGO_URL = siteUrl("/logo-512.png");

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Social profiles linked from the site footer — keep the URLs identical. */
const SOCIAL_PROFILES = [
  "https://x.com/receiptone",
  "https://linkedin.com/company/receiptone",
  "https://facebook.com/receiptone",
];

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: LOGO_URL,
    width: 512,
    height: 512,
  },
  // One App Store entry: both storefronts are the same listing (id6755740822),
  // so the CA one stands in, matching the CA-canonical site.
  sameAs: [APP_STORE_URL.ca, PLAY_STORE_URL, ...SOCIAL_PROFILES],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
};

/** UN/CEFACT codes for a subscription's billing period. */
const BILLING_UNIT: Record<Plan["id"], string> = { week: "WEE", month: "MON", year: "ANN" };

/** French plan names, matching the Pricing section's tabs. Prices are untouched. */
const PLAN_NAME_FR: Record<Plan["id"], string> = {
  week: "Hebdomadaire",
  month: "Mensuel",
  year: "Annuel",
};

/**
 * The @id of the Canadian SoftwareApplication node on /ca (en) or /fr (fr),
 * so other pages (the integration pages) can reference it. /us has none.
 */
export function softwareApplicationId(lang: Lang = "en"): string {
  return `${url(lang === "fr" ? "/fr" : "/ca")}#software`;
}

/** `lang: "fr"` is the Canadian offer described in French, at /fr. */
export function softwareApplicationJsonLd(region: "us" | "ca", lang: Lang = "en") {
  const fr = region === "ca" && lang === "fr";
  const pageUrl = url(region === "us" ? "/us" : fr ? "/fr" : "/ca");
  const country = region === "us" ? "US" : "CA";
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    ...(region === "ca" ? { "@id": softwareApplicationId(fr ? "fr" : "en") } : {}),
    name: SITE_NAME,
    applicationCategory: "FinanceApplication",
    operatingSystem: "iOS, Android, Web",
    ...(fr ? { inLanguage: "fr-CA" } : {}),
    description:
      region === "us"
        ? "ReceiptOne helps US freelancers, contractors, and small businesses organize receipts, track expenses and mileage, and export tax-ready reports."
        : fr
          ? "ReceiptOne aide les travailleurs autonomes, les entrepreneurs et les petites entreprises du Canada à organiser leurs reçus, à suivre la TPS/TVH et le kilométrage, et à exporter des rapports prêts pour leur comptable."
          : "ReceiptOne helps Canadian freelancers, contractors, and small businesses organize receipts, track GST/HST, mileage, and export accountant-ready reports.",
    url: pageUrl,
    publisher: { "@id": ORGANIZATION_ID },
    // The Canadian plan's feature list, as the /ca and /fr pricing cards show
    // it (accounting integrations included). /us is left as it was.
    ...(region === "ca" ? { featureList: fr ? CA_FEATURES_SCHEMA_FR : CA_FEATURES_SCHEMA } : {}),
    // areaServed sits on each Offer: schema.org defines it for Offer, not
    // for SoftwareApplication, so validators would reject it one level up.
    offers: getPlans(region).map((plan) => ({
      "@type": "Offer",
      name: fr ? PLAN_NAME_FR[plan.id] : plan.name,
      price: plan.price,
      priceCurrency: plan.currency,
      areaServed: country,
      url: `${pageUrl}#pricing`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.price,
        priceCurrency: plan.currency,
        referenceQuantity: {
          "@type": "QuantitativeValue",
          value: 1,
          unitCode: BILLING_UNIT[plan.id],
        },
      },
    })),
  };
}

/**
 * A WebPage node for a standalone page about the product: it names the page,
 * its language and its breadcrumb, and points at the SoftwareApplication it
 * describes by @id (defined on /ca or /fr), without repeating its offers.
 */
export function webPageJsonLd(input: {
  path: string;
  name: string;
  description: string;
  lang: Lang;
  dateModified: string;
  /** The page's main image; `src` is a site path (e.g. a Vite asset). */
  image?: { src: string; width: number; height: number };
}) {
  const pageUrl = url(input.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: input.name,
    description: input.description,
    inLanguage: input.lang === "fr" ? "fr-CA" : "en-CA",
    dateModified: input.dateModified,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": ORGANIZATION_ID },
    about: { "@id": softwareApplicationId(input.lang) },
    mainEntity: { "@id": softwareApplicationId(input.lang) },
    ...(input.image && {
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: url(input.image.src),
        width: input.image.width,
        height: input.image.height,
      },
    }),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: url(it.path),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/**
 * One VideoObject per how-to clip embedded on a /faq page, in page order and
 * without duplicates (a clip under two questions is one video). Thumbnail and
 * content URLs are absolute.
 */
export function faqVideosJsonLd(items: { videos?: FaqVideo[] }[]) {
  const seen = new Map<string, FaqVideo>();
  for (const it of items) for (const v of it.videos ?? []) if (!seen.has(v.id)) seen.set(v.id, v);
  return [...seen.values()].map((v) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description,
    thumbnailUrl: url(v.poster),
    contentUrl: url(v.src),
    uploadDate: v.uploadDate ?? FAQ_VIDEO_UPLOAD_DATE,
    duration: isoDuration(v.duration),
    ...(v.inLanguage ? { inLanguage: v.inLanguage } : {}),
  }));
}

/**
 * hreflang set for a page cluster, named by its Canadian English page. The
 * US (en-US) and French (fr-CA) equivalents come from src/lib/locales.ts, so
 * every page of a cluster emits the identical set (each one includes itself).
 * The CA version is canonical, so it is also x-default. A page with no
 * equivalent in any other region or language gets no hreflang at all.
 */
export function regionHreflang(caPath: string, usPath?: string) {
  return hreflangAlternates(caPath, usPath).map(({ hrefLang, path }) => ({
    hrefLang,
    href: url(path),
  }));
}
