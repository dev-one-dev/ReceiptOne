import type { Lang } from "@/lib/locales";
import { integrationHead } from "@/lib/integration-page";
import { XERO_COPY, XERO_PATHS, XERO_SEO, XERO_UPDATED } from "@/lib/xero-page";
import {
  FRESHBOOKS_COPY,
  FRESHBOOKS_PATHS,
  FRESHBOOKS_SEO,
  FRESHBOOKS_UPDATED,
} from "@/lib/freshbooks-page";
import {
  ACCOUNTANTS_COPY,
  ACCOUNTANTS_PATHS,
  ACCOUNTANTS_SEO,
  ACCOUNTANTS_UPDATED,
} from "@/lib/accountants-page";
import { ACCOUNTANTS_PHOTO } from "@/lib/accountants-photo";
import { FRESHBOOKS_PHOTO, XERO_PHOTO } from "@/lib/integration-photos";
import { HUB_COPY, HUB_PATHS, HUB_SEO, HUB_UPDATED } from "@/lib/integrations-hub";

/** <head> of the Xero, FreshBooks, hub and accountants pages (see integrationHead). */
export const xeroHead = (lang: Lang) =>
  integrationHead({
    lang,
    paths: XERO_PATHS,
    seo: XERO_SEO,
    updated: XERO_UPDATED,
    breadcrumb: XERO_COPY[lang].breadcrumb,
    faq: XERO_COPY[lang].faq.items,
    image: XERO_PHOTO.photo,
  });

export const freshbooksHead = (lang: Lang) =>
  integrationHead({
    lang,
    paths: FRESHBOOKS_PATHS,
    seo: FRESHBOOKS_SEO,
    updated: FRESHBOOKS_UPDATED,
    breadcrumb: FRESHBOOKS_COPY[lang].breadcrumb,
    faq: FRESHBOOKS_COPY[lang].faq.items,
    image: FRESHBOOKS_PHOTO.photo,
  });

export const hubHead = (lang: Lang) =>
  integrationHead({
    lang,
    paths: HUB_PATHS,
    seo: HUB_SEO,
    updated: HUB_UPDATED,
    breadcrumb: HUB_COPY[lang].breadcrumb,
    faq: HUB_COPY[lang].faq.items,
  });

export const accountantsHead = (lang: Lang) =>
  integrationHead({
    lang,
    paths: ACCOUNTANTS_PATHS,
    seo: ACCOUNTANTS_SEO,
    updated: ACCOUNTANTS_UPDATED,
    breadcrumb: ACCOUNTANTS_COPY[lang].breadcrumb,
    faq: ACCOUNTANTS_COPY[lang].faq.items,
    image: ACCOUNTANTS_PHOTO,
  });
