import type { Lang } from "@/lib/locales";
import { breadcrumbJsonLd, pageSEO, regionHreflang } from "@/lib/seo";

const HEAD = {
  en: {
    path: "/ca/drivers",
    title: "Mileage Tracker for Uber, Lyft & Delivery Drivers in Canada",
    description:
      "Automatic GPS mileage tracking for Canadian rideshare and delivery drivers. Keep fuel receipts and export a CRA-ready report. 7-day free trial.",
    crumbs: [
      { name: "Home", path: "/ca" },
      { name: "Drivers", path: "/ca/drivers" },
    ],
  },
  fr: {
    path: "/fr/chauffeurs",
    title: "Impôts chauffeur Uber\u00a0: kilométrage et TPS/TVH | ReceiptOne",
    description:
      "Impôts d'un chauffeur Uber ou d'un livreur\u00a0: journal de kilométrage par GPS, reçus, TPS/TVH et rapport T2125. Essai gratuit de 7 jours, sans carte.",
    crumbs: [
      { name: "Accueil", path: "/fr" },
      { name: "Chauffeurs", path: "/fr/chauffeurs" },
    ],
  },
} as const;

/** <head> of /ca/drivers and /fr/chauffeurs, a hreflang pair. */
export function driversHead(lang: Lang) {
  const h = HEAD[lang];
  const seo = pageSEO({
    path: h.path,
    title: h.title,
    description: h.description,
    hreflang: regionHreflang("/ca/drivers"),
  });
  return {
    meta: lang === "fr" ? [...seo.meta, { property: "og:locale", content: "fr_CA" }] : seo.meta,
    links: seo.links,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd([...h.crumbs])),
      },
    ],
  };
}
