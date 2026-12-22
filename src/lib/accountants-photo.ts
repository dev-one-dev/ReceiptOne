import type { Lang } from "@/lib/locales";
// Photo: https://unsplash.com/photos/a-person-holding-a-piece-of-paper-over-a-laptop-9PwLeZA-RGc
// Author: Jakub Żerdzicki (https://unsplash.com/@jakubzerdzicki)
// License: Unsplash License (https://unsplash.com/license): free for commercial
// use, no attribution required. Site download, cropped to 16:9, WebP q80.
import photo800 from "@/assets/accountants/accountant-reviewing-reports-800.webp";
import photo1200 from "@/assets/accountants/accountant-reviewing-reports-1200.webp";
import photo1600 from "@/assets/accountants/accountant-reviewing-reports-1600.webp";

/** The hero photo of /ca/accountants and /fr/comptables, and their schema's primary image. */
export const ACCOUNTANTS_PHOTO = {
  src: photo1600,
  srcSet: `${photo800} 800w, ${photo1200} 1200w, ${photo1600} 1600w`,
  width: 1600,
  height: 900,
};

export const ACCOUNTANTS_PHOTO_ALT: Record<Lang, string> = {
  en: "Accountant reviewing a client's printed report at a desk with a laptop and calculator",
  fr: "Comptable examinant le rapport imprimé d'un client à son bureau, avec ordinateur portable et calculatrice",
};

/** Rendered width: the PageContainer box, 1200px at most. */
export const ACCOUNTANTS_PHOTO_SIZES =
  "(min-width: 1264px) 1200px, (min-width: 1024px) calc(100vw - 64px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)";
