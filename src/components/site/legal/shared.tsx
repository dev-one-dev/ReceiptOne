import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Link2, ListTree, Printer, Sparkles } from "lucide-react";
import logoMark from "@/assets/figma/logo-mark.svg";
import logoWordmark from "@/assets/figma/logo-wordmark.svg";
import { openIdsFromSaved, serializeLegalState } from "@/components/site/legal/saved-state";
import type { Lang } from "@/lib/locales";

export type Region = "all" | "us" | "ca";

export const REGION_OPTIONS: { value: Region; label: string; flag: string }[] = [
  { value: "all", label: "All", flag: "🌐" },
  { value: "us", label: "United States", flag: "🇺🇸" },
  { value: "ca", label: "Canada", flag: "🇨🇦" },
];

/** French labels for the same options, in the same order. */
const REGION_LABELS_FR: Record<Region, string> = {
  all: "Tous",
  us: "États-Unis",
  ca: "Canada",
};

/** Short jurisdiction tags shown next to region-specific headings. */
export const REGION_TAG_LABELS: Record<Lang, Record<"us" | "ca", string>> = {
  en: { us: "US", ca: "CA" },
  fr: { us: "É.-U.", ca: "CA" },
};

export const isRegion = (v: unknown): v is Region => v === "all" || v === "us" || v === "ca";

/* ------------------------- URL + localStorage state ------------------------ */

/**
 * Persisted UI state for /terms and /privacy (and /fr/terms, /fr/privacy). Region lives in the URL so
 * shareable links (e.g. ?region=us#section-18) reproduce the exact view.
 * The ids of the parts and sections the reader closed live in localStorage so
 * they survive refresh without polluting the URL.
 *
 * Every part and section starts open, so the page the server sends holds the
 * whole text and every anchor: readable without JavaScript, by crawlers, and
 * through a deep link such as #section-2-6. What a reader then collapses is
 * applied after the first render, from localStorage.
 *
 * `allPartIds` and `allSectionIds` must be the same arrays on every render
 * (memoized by the caller): a new array makes the saved state be read again.
 */
export function useLegalUIState(storageKey: string, allPartIds: string[], allSectionIds: string[]) {
  const [region, setRegion] = useState<Region>("all");
  const [openParts, setOpenParts] = useState<Set<string>>(() => new Set(allPartIds));
  const [openSections, setOpenSections] = useState<Set<string>>(() => new Set(allSectionIds));
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from URL + localStorage on mount.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const r = params.get("region");
    if (isRegion(r)) setRegion(r);

    try {
      const open = openIdsFromSaved(window.localStorage.getItem(storageKey), {
        parts: allPartIds,
        sections: allSectionIds,
      });
      setOpenParts(new Set(open.parts));
      setOpenSections(new Set(open.sections));
    } catch {
      /* storage blocked (private mode) — keep the defaults */
    }
    setHydrated(true);
  }, [storageKey, allPartIds, allSectionIds]);

  // Persist to localStorage.
  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    try {
      window.localStorage.setItem(
        storageKey,
        serializeLegalState(
          { parts: allPartIds, sections: allSectionIds },
          { parts: openParts, sections: openSections },
        ),
      );
    } catch {
      /* quota / private mode — ignore */
    }
  }, [openParts, openSections, hydrated, storageKey, allPartIds, allSectionIds]);

  // Sync region to URL without scrolling.
  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (region === "all") url.searchParams.delete("region");
    else url.searchParams.set("region", region);
    window.history.replaceState({}, "", url.toString());
  }, [region, hydrated]);

  const toggle = (set: Set<string>, id: string) => {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  };

  const toggleSection = useCallback(
    (id: string) => setOpenSections((prev) => toggle(prev, id)),
    [],
  );
  const togglePart = useCallback((id: string) => setOpenParts((prev) => toggle(prev, id)), []);

  return {
    region,
    setRegion,
    openParts,
    openSections,
    setOpenParts,
    setOpenSections,
    toggleSection,
    togglePart,
    hydrated,
  };
}

/* --------------------------------- Top bar --------------------------------- */

/** Each document's page in either language. */
const DOCUMENT_PATHS = {
  privacy: { en: "/privacy", fr: "/fr/privacy" },
  terms: { en: "/terms", fr: "/fr/terms" },
} as const;

export type LegalDocumentKey = keyof typeof DOCUMENT_PATHS;

/** A link to /fr is not "the current page" on /fr/privacy: only an exact match is. */
const EXACT = { exact: true } as const;

const BAR_PILL =
  "items-center gap-2 rounded-full border border-border bg-card py-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-accent hover:text-accent-foreground";

/**
 * Sticky bar of the legal pages: logo, the same document in the other
 * language, table of contents (until the sidebar shows it), and the way back
 * to the site. Most readers come from the mobile app, so nothing here is
 * hidden on a phone: below `sm` the bar has two rows, logo and language on the
 * first, contents and "Back to site" on the second.
 */
export function LegalTopBar({
  lang,
  doc,
  title,
  home,
  labels,
  onOpenToc,
}: {
  lang: Lang;
  /** Which of the two documents this page is. */
  doc: LegalDocumentKey;
  /** Shown beside the logo on wide screens. */
  title: string;
  home: "/ca" | "/fr";
  labels: { openToc: string; contents: string; backToSite: string };
  onOpenToc: () => void;
}) {
  return (
    <div className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 print:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 px-4 py-3 sm:flex sm:px-6 sm:py-4 lg:px-8">
        <div className="flex items-center gap-3 sm:mr-auto">
          <Link to={home} activeOptions={EXACT} className="flex items-center gap-2">
            <img src={logoMark} alt="" aria-hidden className="block size-10" />
            <img src={logoWordmark} alt="ReceiptOne" className="block h-6 w-auto" />
          </Link>
          <p className="hidden text-sm text-muted-foreground lg:block">{title}</p>
        </div>
        <LanguageLinks lang={lang} doc={doc} />
        <button
          type="button"
          onClick={onOpenToc}
          className={`inline-flex max-w-full min-w-0 justify-self-start px-3 lg:hidden ${BAR_PILL}`}
          aria-label={labels.openToc}
        >
          <ListTree className="size-4 shrink-0" />
          <span className="truncate">{labels.contents}</span>
        </button>
        <Link
          to={home}
          activeOptions={EXACT}
          className={`inline-flex justify-self-end px-4 ${BAR_PILL}`}
        >
          {labels.backToSite}
        </Link>
      </div>
    </div>
  );
}

/** EN / FR: the same document in the other language. The current one is marked. */
function LanguageLinks({ lang, doc }: { lang: Lang; doc: LegalDocumentKey }) {
  const paths = DOCUMENT_PATHS[doc];
  const linkClass = (current: boolean) =>
    `rounded-full px-2.5 py-1 transition-colors ${
      current
        ? "bg-foreground text-background"
        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
    }`;
  return (
    <div
      role="group"
      aria-label={lang === "fr" ? "Langue" : "Language"}
      className="inline-flex items-center gap-1 justify-self-end rounded-full border border-border bg-card p-1 text-sm font-medium"
    >
      <Link
        to={paths.en}
        hrefLang="en-CA"
        lang="en"
        aria-label="EN, English"
        aria-current={lang === "en" ? "page" : undefined}
        className={linkClass(lang === "en")}
      >
        EN
      </Link>
      <Link
        to={paths.fr}
        hrefLang="fr-CA"
        lang="fr"
        aria-label="FR, Français"
        aria-current={lang === "fr" ? "page" : undefined}
        className={linkClass(lang === "fr")}
      >
        FR
      </Link>
    </div>
  );
}

/* ------------------------------ Region switcher ---------------------------- */

export function RegionSwitcher({
  region,
  onChange,
  lang = "en",
}: {
  region: Region;
  onChange: (r: Region) => void;
  lang?: Lang;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={lang === "fr" ? "Région" : "Jurisdiction"}
      className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1 print:hidden"
    >
      {REGION_OPTIONS.map((o) => {
        const active = region === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
              active
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <span aria-hidden>{o.flag}</span>
            {lang === "fr" ? REGION_LABELS_FR[o.value] : o.label}
          </button>
        );
      })}
    </div>
  );
}

export function RegionTag({ children, tone }: { children: ReactNode; tone: "us" | "ca" }) {
  const cls =
    tone === "us"
      ? "border-blue-500/40 bg-blue-500/10 text-blue-600 dark:text-blue-300"
      : "border-red-500/40 bg-red-500/10 text-red-600 dark:text-red-300";
  return (
    <span
      className={`ml-2 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cls}`}
    >
      {children}
    </span>
  );
}

/* --------------------------- Region-aware paragraph ------------------------ */

/**
 * Visually de-emphasize paragraphs that don't apply to the active region
 * while preserving them in the document order so the original text structure
 * is never lost.
 */
export function RegionParagraph({
  active,
  label,
  children,
}: {
  active: boolean;
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-lg border p-4 transition-all ${
        active
          ? "border-foreground/30 bg-accent/40 text-foreground"
          : "border-dashed border-border/60 bg-muted/20 text-muted-foreground/70 opacity-70 print:opacity-100"
      }`}
      data-region-applicable={active ? "true" : "false"}
    >
      <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </p>
      <div className="leading-7 [&>p+p]:mt-3">{children}</div>
    </div>
  );
}

/* ------------------------------ Anchor button ----------------------------- */

/**
 * Copies a deep link to the section/part. Includes the active region so the
 * recipient sees the same view.
 */
export function AnchorButton({
  hash,
  region,
  label,
  className,
  lang = "en",
}: {
  hash: string;
  region: Region;
  label?: string;
  className?: string;
  lang?: Lang;
}) {
  const fr = lang === "fr";
  label ??= fr ? "Copier le lien" : "Copy link";
  const [copied, setCopied] = useState(false);

  const onClick = async () => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.hash = hash;
    if (region === "all") url.searchParams.delete("region");
    else url.searchParams.set("region", region);
    const href = url.toString();
    try {
      await navigator.clipboard.writeText(href);
    } catch {
      window.prompt(fr ? "Copier le lien" : "Copy link", href);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        void onClick();
      }}
      aria-label={label}
      title={copied ? (fr ? "Lien copié!" : "Copied!") : label}
      className={`inline-flex items-center justify-center rounded-md p-1.5 text-muted-foreground/70 opacity-0 transition-all hover:bg-accent hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100 print:hidden ${className ?? ""}`}
    >
      {copied ? <Check className="size-3.5" /> : <Link2 className="size-3.5" />}
    </button>
  );
}

/* --------------------------------- Print ---------------------------------- */

/**
 * Prints a clean version with all sections expanded for the active region.
 * Restores prior open state afterward.
 */
export function PrintButton({
  onBeforePrint,
  onAfterPrint,
  className,
  lang = "en",
}: {
  onBeforePrint: () => void;
  onAfterPrint: () => void;
  className?: string;
  lang?: Lang;
}) {
  const handlePrint = () => {
    if (typeof window === "undefined") return;
    onBeforePrint();
    // Wait for React to flush state + open accordions before printing.
    window.setTimeout(() => {
      window.print();
      window.setTimeout(onAfterPrint, 200);
    }, 80);
  };

  return (
    <button
      type="button"
      onClick={handlePrint}
      className={`inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground print:hidden ${className ?? ""}`}
    >
      <Printer className="size-4" />
      {lang === "fr" ? "Imprimer / Exporter" : "Print / Export"}
    </button>
  );
}

/* --------------------------------- Helpers -------------------------------- */

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

export const useStable = <T,>(value: T): T => useMemo(() => value, [value]);

/* --------------------------------- Summary -------------------------------- */

/**
 * Compact, region-aware "TL;DR" sidebar shown to the right of /terms and
 * /privacy. Highlights the key takeaways so users can grasp the document
 * before diving into the full text.
 */
export type SummaryItem = {
  title: string;
  body: string;
  region?: Region; // omit or "all" = always shown
};

export function LegalSummary({
  title,
  subtitle,
  items,
  region,
  lang = "en",
}: {
  title?: string;
  subtitle?: string;
  items: SummaryItem[];
  region: Region;
  lang?: Lang;
}) {
  const fr = lang === "fr";
  title ??= fr ? "Résumé" : "Summary";
  const tags = REGION_TAG_LABELS[lang];
  const visible = items.filter(
    (i) => !i.region || i.region === "all" || region === "all" || region === i.region,
  );
  return (
    <aside
      aria-label={title}
      className="rounded-2xl border border-border bg-card/60 p-5 shadow-sm backdrop-blur"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="inline-flex size-7 items-center justify-center rounded-full bg-foreground text-background">
          <Sparkles className="size-3.5" />
        </span>
        <div>
          <p className="font-display text-sm font-semibold tracking-normal text-foreground">
            {title}
          </p>
          {subtitle && (
            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <ul className="space-y-3">
        {visible.map((item) => (
          <li key={item.title} className="rounded-lg border border-border/60 bg-background/60 p-3">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">{item.title}</p>
              {item.region === "us" && <RegionTag tone="us">{tags.us}</RegionTag>}
              {item.region === "ca" && <RegionTag tone="ca">{tags.ca}</RegionTag>}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground/80">
        {fr
          ? "Ce résumé est fourni à titre indicatif seulement et ne remplace pas le document complet ci-dessous."
          : "This summary is for convenience only and does not replace the full document below."}
      </p>
    </aside>
  );
}
