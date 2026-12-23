import { useEffect, useState } from "react";
import { FR_CTA_NARROW, PrimaryCta } from "@/components/site/PrimaryCta";
import type { Lang } from "@/lib/locales";
import { ROUTES } from "@/lib/routes";

/** The hero button's own label (HeroCtaRow), and the bar's landmark name. */
const COPY: Record<Lang, { cta: string; label: string }> = {
  en: { cta: "Start 7-day free trial", label: "Free trial" },
  fr: { cta: "Commencer l'essai gratuit de 7 jours", label: "Essai gratuit" },
};

/** What the bar waits for: the hero's trial button, else the hero (its h1). */
const START = ["[data-hero-cta] a[href]", "main h1"];
/** Where the bar steps aside: the final CTA strip and the footer. */
const END = '[data-cta-location="final_cta"], footer[data-cta-location="footer"]';

/**
 * The trial CTA pinned to the bottom of phones (< 768px) on /ca, /fr and the
 * CA/FR integration pages. Shown once the hero's button has scrolled off the
 * top, hidden while the final CTA or the footer is on screen.
 *
 * Render it right after the last content above the final CTA or footer: the
 * spacer it leaves there is as tall as the bar, so that content can always
 * scroll clear of it. Spacer and bar are both in the server HTML and the bar
 * is fixed and only fades and slides, so showing it never shifts the layout.
 *
 * The :has() variant keeps it away while the cookie banner, which sits in the
 * same place, is open.
 */
export function StickyMobileCta({
  lang,
  href = ROUTES.signup,
  label,
}: {
  lang: Lang;
  href?: string;
  /** Replaces the trial label (and names the bar) when the bar links elsewhere. */
  label?: string;
}) {
  const [visible, setVisible] = useState(false);
  const t = COPY[lang];

  useEffect(() => {
    const start = START.map((s) => document.querySelector(s)).find(Boolean);
    if (!start || typeof IntersectionObserver === "undefined") return;
    const ends = new Set<Element>(document.querySelectorAll(END));
    const endsOnScreen = new Set<Element>();
    let pastStart = false;
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === start) pastStart = !e.isIntersecting && e.boundingClientRect.bottom <= 0;
        else if (e.isIntersecting) endsOnScreen.add(e.target);
        else endsOnScreen.delete(e.target);
      }
      setVisible(pastStart && endsOnScreen.size === 0);
    });
    observer.observe(start);
    ends.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="h-[calc(4rem+env(safe-area-inset-bottom))] md:hidden print:hidden"
      />
      <div
        role="region"
        aria-label={label ?? t.label}
        data-sticky-cta={visible ? "visible" : "hidden"}
        data-cta-location="sticky_mobile"
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-paper px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] transition-[opacity,translate,visibility] duration-200 motion-reduce:transition-none md:hidden print:hidden [body:has(#cookie-consent-title)_&]:hidden ${
          visible ? "visible translate-y-0 opacity-100" : "invisible translate-y-full opacity-0"
        }`}
      >
        <PrimaryCta
          href={href}
          className={lang === "fr" ? `sm:w-full ${FR_CTA_NARROW}` : "sm:w-full"}
        >
          {label ?? t.cta}
        </PrimaryCta>
      </div>
    </>
  );
}
