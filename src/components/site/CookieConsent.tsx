import { useCallback, useEffect, useRef, useState, type Ref } from "react";
import { Link, useLocation, useRouterState } from "@tanstack/react-router";
import {
  OPEN_CONSENT_EVENT,
  deleteAnalyticsCookies,
  getConsent,
  onConsentChangedElsewhere,
  saveConsent,
  type ConsentChoice,
} from "@/lib/consent";
import { getAnalytics } from "@/lib/analytics";
import { deleteAttribution, storeAttribution } from "@/lib/attribution";
import { useLang } from "@/lib/use-lang";
import { isUsPath, type Lang } from "@/lib/locales";

type BannerCopy = {
  title: string;
  /** First paragraph: what is used, and for what. */
  body: string;
  /** Second paragraph, up to the policy link. */
  choice: string;
  link: string;
  accept: string;
  essential: string;
};

/** Word for word the web app's banner (its cookies.en.json / cookies.fr.json): change both. */
const COPY: Record<Lang, BannerCopy> = {
  en: {
    title: "Cookies on ReceiptOne",
    body: "Essential cookies make ReceiptOne work. With your OK, we also use Google Analytics and PostHog to see what is useful and fix errors, and one cookie that remembers which campaign link brought you here.",
    choice:
      "If you choose Essential only, none of that loads and everything works the same. You can change your choice any time in Cookie settings. See our",
    link: "Cookie Policy",
    accept: "Accept all",
    essential: "Essential only",
  },
  fr: {
    title: "Les témoins sur ReceiptOne",
    body: "Les témoins essentiels font fonctionner ReceiptOne. Avec votre accord, nous utilisons aussi Google Analytics et PostHog pour voir ce qui est utile et corriger les erreurs, ainsi qu’un témoin qui retient le lien de campagne qui vous a amené ici.",
    choice:
      "Si vous choisissez Essentiels seulement, rien de tout cela n’est chargé et tout fonctionne de la même façon. Vous pouvez modifier votre choix en tout temps dans les Paramètres des témoins. Consultez notre",
    link: "Politique relative aux témoins",
    accept: "Tout accepter",
    essential: "Essentiels seulement",
  },
};

type BannerLayout = Record<"wrap" | "card" | "title" | "body" | "buttons" | "button", string>;

/**
 * Every page but /us. Phones: a compact bar on the bottom edge, shown once the
 * hero button has scrolled away (see useBannerDue).
 * From sm: a 400px card in the bottom-right corner, away from the left-aligned
 * hero CTA. The two buttons share one row in equal columns, 44px tall.
 */
const LAYOUT: BannerLayout = {
  wrap: "pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-end sm:p-6 print:hidden",
  card: "pointer-events-auto flex w-full flex-col gap-3 border-t border-hairline bg-paper p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_12px_40px_rgba(0,0,0,0.10)] sm:w-[400px] sm:rounded-card sm:border sm:p-4",
  title: "font-display text-body font-semibold text-ink",
  body: "mt-1 font-sans text-label text-ink-80 sm:text-sm",
  buttons: "grid grid-cols-2 gap-2",
  button:
    "h-11 rounded-pill border border-ink px-1 font-display text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
};

/**
 * /us keeps its full-width strip from sm. Phones get the compact bar of the
 * other pages: a taller one covers the page's only button.
 */
const LAYOUT_US: BannerLayout = {
  wrap: "pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center sm:px-6 sm:pb-4 lg:px-8 print:hidden",
  card: "pointer-events-auto flex w-full max-w-[1200px] flex-col gap-3 border-t border-hairline bg-paper p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_12px_40px_rgba(0,0,0,0.10)] sm:flex-row sm:rounded-card sm:border sm:p-4 sm:items-center sm:justify-between sm:gap-6",
  title: "font-display text-body font-semibold text-ink",
  body: "mt-1 font-sans text-label text-ink-80 sm:text-sm",
  buttons: "grid shrink-0 grid-cols-2 gap-2",
  button:
    "h-11 rounded-pill border border-ink px-4 font-display text-sm font-semibold whitespace-nowrap transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember",
};

// Same size on purpose: equal prominence. Accept all is filled, Essential only
// is outlined; both are ink on paper.
const FILLED = "bg-ink text-paper";
const OUTLINED = "bg-paper text-ink";

type BannerProps = {
  lang: Lang;
  /** The /us layout (LAYOUT_US). */
  us?: boolean;
  onChoose: (choice: ConsentChoice) => void;
  firstButtonRef?: Ref<HTMLButtonElement>;
};

/** The banner itself, stateless: title, text, policy link and the two choice buttons. */
export function CookieConsentBanner({ lang, us = false, onChoose, firstButtonRef }: BannerProps) {
  const t = COPY[lang];
  const c = us ? LAYOUT_US : LAYOUT;
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-text"
      className={c.wrap}
      // Never a search result's description: Google renders the page, banner included.
      data-nosnippet
    >
      <div className={c.card}>
        <div className="min-w-0">
          <p id="cookie-consent-title" className={c.title}>
            {t.title}
          </p>
          <div id="cookie-consent-text" className={c.body}>
            <p>{t.body}</p>
            <p className="mt-1.5">
              {t.choice}{" "}
              <Link
                to={lang === "fr" ? "/fr/privacy" : "/privacy"}
                hash="section-2-4"
                className="text-ink underline underline-offset-4"
              >
                {t.link}
              </Link>
              .
            </p>
          </div>
        </div>
        <div className={c.buttons}>
          <button
            ref={firstButtonRef}
            type="button"
            className={`${c.button} ${FILLED}`}
            onClick={() => onChoose("granted")}
          >
            {t.accept}
          </button>
          <button
            type="button"
            className={`${c.button} ${OUTLINED}`}
            onClick={() => onChoose("denied")}
          >
            {t.essential}
          </button>
        </div>
      </div>
    </div>
  );
}

/** The hero's first button, as for the sticky phone bar; on the logbook template page, its downloads. */
const HERO_BUTTON = "[data-hero-cta] a[href], [data-downloads]";

/**
 * Whether the banner may show yet. Phones (below sm), outside /us, on a page
 * with a hero button: only once that button has scrolled off the top, so the
 * banner never covers it. A button still below the screen does not count.
 * Everywhere else: at once. Stays true from then on, across pages too.
 */
function useBannerDue(waiting: boolean, us: boolean): [boolean, () => void] {
  const [due, setDue] = useState(false);
  const show = useCallback(() => setDue(true), []);
  // The page actually on screen: during a navigation, `location` is already
  // the next page while the old one is still in the DOM.
  const page = useRouterState({ select: (s) => s.resolvedLocation?.pathname });

  useEffect(() => {
    if (!waiting || due) return;
    const phone = window.matchMedia("(width < 40rem)");
    const button = document.querySelector(HERO_BUTTON);
    if (us || !phone.matches || !button || typeof IntersectionObserver === "undefined") {
      show();
      return;
    }
    // The tall bottom margin counts a button below the screen as in view, so
    // the only way out is off the top, even when a jump link skips past it.
    const observer = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        // A button removed by a navigation reports an empty box: not a scroll.
        if (e.target.isConnected && !e.isIntersecting && e.boundingClientRect.bottom <= 0) show();
      },
      { rootMargin: "0px 0px 100000px 0px" },
    );
    observer.observe(button);
    // Rotated or resized past the breakpoint: the desktop card.
    phone.addEventListener("change", show);
    return () => {
      observer.disconnect();
      phone.removeEventListener("change", show);
    };
  }, [waiting, due, us, page, show]);

  return [due, show];
}

/** Starts or stops everything optional. No choice yet counts as "Essential only". */
function applyConsent(choice: ConsentChoice | null): void {
  const analytics = getAnalytics();
  if (choice === "granted") {
    analytics?.grant();
    storeAttribution();
  } else {
    analytics?.deny();
    deleteAnalyticsCookies();
    deleteAttribution();
  }
}

/**
 * Consent banner + analytics wiring. Client-only: renders nothing until
 * mounted, then (once due, see useBannerDue) shows until ro_consent is set.
 * Not a wall -- a strip pinned to the bottom that leaves the page readable and
 * usable.
 *
 * A choice made in another tab, or in the web app, applies here as soon as this
 * page is looked at again.
 *
 * Also owns the delegated cta_click listener, which only reports once
 * consent is granted (see lib/analytics.ts).
 */
export function CookieConsent() {
  const lang = useLang();
  const us = isUsPath(useLocation().pathname);
  const [open, setOpen] = useState(false);
  const [due, showNow] = useBannerDue(open, us);
  const visible = open && due;
  const focusOnOpen = useRef(false);
  const returnFocusTo = useRef<HTMLElement | null>(null);
  const firstButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const choice = getConsent();
    applyConsent(choice);
    if (choice === null) setOpen(true);

    const unfollow = onConsentChangedElsewhere((next) => {
      applyConsent(next);
      setOpen(next === null);
    });

    const onOpen = () => {
      returnFocusTo.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      focusOnOpen.current = true;
      setOpen(true);
      showNow();
      // Already open: the effect below won't re-run, so focus here.
      firstButton.current?.focus();
    };
    // Capture phase so the event is seen even if a handler further down
    // unmounts the link (e.g. the mobile menu closing on click).
    const onClick = (event: MouseEvent) => getAnalytics()?.handleClick(event);

    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    document.addEventListener("click", onClick, true);
    return () => {
      unfollow();
      window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
      document.removeEventListener("click", onClick, true);
    };
  }, [showNow]);

  useEffect(() => {
    if (visible && focusOnOpen.current) {
      focusOnOpen.current = false;
      firstButton.current?.focus();
    }
  }, [visible]);

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    applyConsent(choice);
    setOpen(false);
    returnFocusTo.current?.focus();
    returnFocusTo.current = null;
  };

  if (!visible) return null;

  return <CookieConsentBanner lang={lang} us={us} onChoose={choose} firstButtonRef={firstButton} />;
}
