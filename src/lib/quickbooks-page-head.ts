import type { Lang } from "@/lib/locales";
import { integrationHead } from "@/lib/integration-page";
import { QBO_PHOTO } from "@/lib/integration-photos";
import { QBO_COPY, QBO_PATHS, QBO_SEO, QBO_UPDATED } from "@/lib/quickbooks-page";

/** <head> of the QuickBooks integration pages (see integrationHead). */
export function qboHead(lang: Lang) {
  const copy = QBO_COPY[lang];
  return integrationHead({
    lang,
    paths: QBO_PATHS,
    seo: QBO_SEO,
    updated: QBO_UPDATED,
    breadcrumb: copy.breadcrumb,
    faq: copy.faq.items,
    image: QBO_PHOTO.photo,
  });
}
