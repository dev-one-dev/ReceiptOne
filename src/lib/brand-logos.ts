import quickbooksLogo from "@/assets/integrations/quickbooks-logo.webp";
import xeroLogo from "@/assets/integrations/xero-logo.svg";
import freshbooksLogo from "@/assets/integrations/freshbooks-logo.svg";
import telegramLogo from "@/assets/integrations/telegram-logo.webp";

/*
 * Partner logos for the integration cards and pages. QuickBooks, FreshBooks
 * and Telegram are the files the web portal's Integrations page uses
 * (ReceiptOne-Web-Portal src/assets/integrations): the SVG is a byte-identical
 * copy, the PNGs are downscaled to WebP at 3x with the aspect ratio kept (no
 * crop, no recolour). Xero is the official blue wordmark from Xero's
 * Brandfolder ("Xero Wordmark Blue.svg", #3ECCFF), byte-identical.
 *
 * Plain, never in a tile: Intuit's co-branding guide (Sep 2025) forbids
 * putting the QuickBooks logo "in a containing shape" and asks that it be
 * "smaller than your logo" (ReceiptOne's header logo is 40px), with clear
 * space of half the symbol's height. So the wide lockups (QuickBooks,
 * FreshBooks) sit at 28px, Telegram's round mark at 40px and the Xero
 * wordmark at 22px, where its solid letters weigh about the same as the
 * lockups; all centred in one 40px row so the headings below line up.
 *
 * Xero's clear space is the width of the "x" (27.6 of the wordmark's 29
 * units, so about 21px at 22px). The row leaves 9px above and below, plus the
 * 16px margins around it; on the hub cards (16/20px padding) XERO_HUB_INSET
 * tops up the left side.
 *
 * Every placement has the brand name in the adjacent heading, so the image is
 * decorative: alt="".
 */
export type Brand = "quickbooks" | "xero" | "freshbooks" | "telegram";

export const LOGOS: Record<Brand, { src: string; width: number; height: number }> = {
  quickbooks: { src: quickbooksLogo, width: 109, height: 28 }, // 328x84 file
  freshbooks: { src: freshbooksLogo, width: 129, height: 28 }, // viewBox 608.59x131.77
  xero: { src: xeroLogo, width: 78, height: 22 }, // viewBox 103x29
  telegram: { src: telegramLogo, width: 40, height: 40 }, // 120x120 file
};

/** Extra left margin for the Xero wordmark in the hub's p-4 sm:p-5 cards (clear space). */
export const XERO_HUB_INSET = "ml-1.5 sm:ml-0.5";

/** The brand an integration card links to, from its href. */
export function brandFromHref(href: string): Brand | undefined {
  return (Object.keys(LOGOS) as Brand[]).find((b) => href.includes(b));
}
