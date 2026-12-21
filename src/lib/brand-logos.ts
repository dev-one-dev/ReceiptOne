import quickbooksLogo from "@/assets/integrations/quickbooks-logo.webp";
import xeroLogo from "@/assets/integrations/xero-logo.svg";
import freshbooksLogo from "@/assets/integrations/freshbooks-logo.svg";
import telegramLogo from "@/assets/integrations/telegram-logo.webp";

/*
 * Partner logos for the integration cards and pages, the same files the web
 * portal's Integrations page uses (ReceiptOne-Web-Portal
 * src/assets/integrations): the SVGs are byte-identical copies, the PNGs are
 * downscaled to WebP at 3x with the aspect ratio kept (no crop, no recolour).
 *
 * Plain, never in a tile: Intuit's co-branding guide (Sep 2025) forbids
 * putting the QuickBooks logo "in a containing shape" and asks that it be
 * "smaller than your logo" (ReceiptOne's header logo is 40px), with clear
 * space of half the symbol's height. So the wide lockups (QuickBooks,
 * FreshBooks) sit at 28px and the round marks (Xero, Telegram) at 40px, all
 * centred in one 40px row so the headings below line up across cards.
 *
 * Every placement has the brand name in the adjacent heading, so the image is
 * decorative: alt="".
 */
export type Brand = "quickbooks" | "xero" | "freshbooks" | "telegram";

export const LOGOS: Record<Brand, { src: string; width: number; height: number }> = {
  quickbooks: { src: quickbooksLogo, width: 109, height: 28 }, // 328x84 file
  freshbooks: { src: freshbooksLogo, width: 129, height: 28 }, // viewBox 608.59x131.77
  xero: { src: xeroLogo, width: 39, height: 40 }, // viewBox 45x46
  telegram: { src: telegramLogo, width: 40, height: 40 }, // 120x120 file
};

/** The brand an integration card links to, from its href. */
export function brandFromHref(href: string): Brand | undefined {
  return (Object.keys(LOGOS) as Brand[]).find((b) => href.includes(b));
}
