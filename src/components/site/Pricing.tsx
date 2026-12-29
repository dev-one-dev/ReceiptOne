import { useId, useLayoutEffect, useState, type CSSProperties } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import caWeeklyImg from "@/assets/figma/mileage-auto/Graphic-Small.webp";
import caMonthlyImg from "@/assets/figma/mileage-auto/Graphic-Small2.webp";
import caAnnualImg from "@/assets/figma/mileage-auto/Graphic-Small3.webp";
import usEagleWeek304 from "@/assets/figma/mileage-auto/US/pricing-eagle-week-304.webp";
import usEagleWeek608 from "@/assets/figma/mileage-auto/US/pricing-eagle-week-608.webp";
import usEagleWeek1216 from "@/assets/figma/mileage-auto/US/pricing-eagle-week-1216.webp";
import usEagleMonth304 from "@/assets/figma/mileage-auto/US/pricing-eagle-month-304.webp";
import usEagleMonth608 from "@/assets/figma/mileage-auto/US/pricing-eagle-month-608.webp";
import usEagleMonth874 from "@/assets/figma/mileage-auto/US/pricing-eagle-month-874.webp";
import usEagleYear304 from "@/assets/figma/mileage-auto/US/pricing-eagle-year-304.webp";
import usEagleYear608 from "@/assets/figma/mileage-auto/US/pricing-eagle-year-608.webp";
import usEagleYear1216 from "@/assets/figma/mileage-auto/US/pricing-eagle-year-1216.webp";
import { StoreBadge } from "@/components/site/StoreBadge";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  CA_FEATURES_FR,
  SCAN_LIMIT,
  formatPrice,
  formatPriceFr,
  getPlanFeatures,
  getPlans,
  TRIAL_DAYS,
  type Plan,
} from "@/lib/pricing";
import { useLang } from "@/lib/use-lang";

type Platform = "ios" | "android" | "desktop";
type Region = "ca" | "us";

function usePlatform(): Platform {
  const [platform, setPlatform] = useState<Platform>("desktop");
  // useLayoutEffect (not useEffect) so the platform-specific badge commits
  // before the browser paints the hydrated frame, avoiding a visible
  // both-badges-then-one flash on mobile.
  useLayoutEffect(() => {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/i.test(ua)) setPlatform("ios");
    else if (/Android/i.test(ua)) setPlatform("android");
  }, []);
  return platform;
}

type PlanImage = { src: string; srcSet?: string };

/** 912x840, the largest beaver art there is. */
const CA_PLAN_IMAGES: Record<Plan["id"], PlanImage> = {
  week: { src: caWeeklyImg },
  month: { src: caMonthlyImg },
  year: { src: caAnnualImg },
};

/**
 * Cut from the originals embedded in pricing-us.svg, same framing as 912x840.
 * Monthly stops at 874px, its original's own size.
 */
const US_PLAN_IMAGES: Record<Plan["id"], PlanImage> = {
  week: {
    src: usEagleWeek608,
    srcSet: `${usEagleWeek304} 304w, ${usEagleWeek608} 608w, ${usEagleWeek1216} 1216w`,
  },
  month: {
    src: usEagleMonth608,
    srcSet: `${usEagleMonth304} 304w, ${usEagleMonth608} 608w, ${usEagleMonth874} 874w`,
  },
  year: {
    src: usEagleYear608,
    srcSet: `${usEagleYear304} 304w, ${usEagleYear608} 608w, ${usEagleYear1216} 1216w`,
  },
};
/** Rendered widths: ~520px from md, 30rem from sm, 5.5rem on phones. */
const MASCOT_SIZES = "(min-width: 768px) 520px, (min-width: 640px) 480px, 88px";

/**
 * Mascot geometry from md up, per image. Each one is anchored to the card's
 * bottom-right corner and sized relative to the card, so it follows the list if
 * items are added or removed.
 *
 * - `left` / `right`: the part of the image's width that must fit beside the
 *   text. `left` is the animal's leftmost edge at the height of the widest text
 *   (last list item, button, badges); past `right` only the shoulder or empty
 *   margin is cropped by the card, never the face, cap or raised hand.
 * - `max`: height cap, % of the card (the animal fills 91-95% of the image).
 *
 * tests/pricing-mascot.test.ts checks these against the images' pixels.
 */
type MascotFit = { left: number; right: number; max: number };
type MascotLayout = {
  /**
   * Width the text keeps, from the card's inner edge: the widest line plus a
   * 12px gap, minus the card's 2 x 36px padding (100cqw is its content box).
   */
  textCut: number;
  fit: Record<Plan["id"], MascotFit>;
};
const MASCOT_LAYOUT: Record<"ca" | "fr" | "us", MascotLayout> = {
  // Widest: "Send to QuickBooks, Xero and FreshBooks", ends under 331px (measured for
  // the slightly longer "Sync with ...").
  ca: {
    textCut: 280,
    fit: {
      week: { left: 0.16, right: 0.82, max: 78 },
      month: { left: 0.075, right: 0.795, max: 78 },
      year: { left: 0.17, right: 0.82, max: 78 },
    },
  },
  // Widest: the trial button, ends at 362px.
  fr: {
    textCut: 302,
    fit: {
      week: { left: 0.16, right: 0.82, max: 78 },
      month: { left: 0.085, right: 0.795, max: 78 },
      year: { left: 0.17, right: 0.82, max: 78 },
    },
  },
  // Widest: the two store badges, end at 297px.
  us: {
    textCut: 237,
    fit: {
      week: { left: 0.11, right: 0.88, max: 78 },
      month: { left: 0.07, right: 1, max: 78 },
      year: { left: 0, right: 0.79, max: 78 },
    },
  },
};
/** Image height per unit of width (912x840). */
const MASCOT_RATIO = 840 / 912;

function mascotStyle(variant: keyof typeof MASCOT_LAYOUT, id: Plan["id"]): CSSProperties {
  const { textCut, fit } = MASCOT_LAYOUT[variant];
  const { left, right, max } = fit[id];
  const perPx = (MASCOT_RATIO / (right - left)).toFixed(3);
  return {
    "--mascot-h": `min(${max}%, calc((100cqw - ${textCut}px) * ${perPx}))`,
    "--mascot-shift": `${((1 - right) * 100).toFixed(1)}%`,
  } as CSSProperties;
}

/**
 * French display labels for the Canadian plans. Only names, periods and the
 * feature list are translated here; prices, currency and the plan data in
 * src/lib/pricing.ts are untouched. "TPS / TVH / TVP" and "ARC" follow the
 * portal's fr locale.
 */
const PLAN_NAME_FR: Record<Plan["id"], string> = {
  week: "Hebdomadaire",
  month: "Mensuel",
  year: "Annuel",
};
const PLAN_PERIOD_FR: Record<Plan["id"], string> = {
  week: "/ semaine",
  month: "/ mois",
  year: "/ an",
};

/** A year's worth of the Monthly price. */
function monthlyBasisPerYear(monthly: Plan): number {
  return parseFloat(monthly.price) * 12;
}

/**
 * % saved by paying Yearly instead of 12x the Monthly price, rounded.
 * Shown inline in the Yearly toggle.
 */
function yearlySavingPercent(monthly: Plan, yearly: Plan): number {
  return Math.round((1 - parseFloat(yearly.price) / monthlyBasisPerYear(monthly)) * 100);
}

/**
 * The French trial label is 262px wide at 16px, too wide for the card's text
 * column on phones. Below 430px the button reaches 16px into the card's 28px
 * padding on each side; below 375px the label also drops to 15px. Narrower
 * than 360px it wraps, and the button grows with it (min 44px).
 */
const FR_CARD_CTA =
  "max-sm:h-auto max-sm:min-h-11 max-sm:py-2.5 max-[429px]:-mx-4 max-[429px]:w-auto max-[389px]:px-3.5 max-[374px]:px-4 max-[374px]:text-[15px]";

function StoreCTA({ region }: { region: Region }) {
  const platform = usePlatform();
  const fr = useLang() === "fr" && region === "ca";

  // Stacked, button first, on mobile; one wrapping row from sm; from md the
  // badges sit under the button, so the row stays clear of the mascot.
  return (
    <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center md:flex-col md:flex-nowrap md:items-start">
      <PrimaryCta href={ROUTES.signup} className={fr ? FR_CARD_CTA : undefined}>
        {fr
          ? `Commencer l'essai gratuit de ${TRIAL_DAYS} jours`
          : `Start ${TRIAL_DAYS}-day free trial`}
      </PrimaryCta>
      <div className="flex flex-wrap items-center gap-3">
        {platform !== "android" && <StoreBadge platform="apple" region={region} />}
        {platform !== "ios" && <StoreBadge platform="google" region={region} />}
      </div>
    </div>
  );
}

export function Pricing({ region = "ca" }: { region?: Region }) {
  const plans = getPlans(region);
  const fr = useLang() === "fr" && region === "ca";
  const features = fr ? CA_FEATURES_FR : getPlanFeatures(region);
  const planName = (p: Plan) => (fr ? PLAN_NAME_FR[p.id] : p.name);
  const planPeriod = (p: Plan) => (fr ? PLAN_PERIOD_FR[p.id] : p.period);
  // "9,99 $ CA" on /fr, with spaces that never break.
  const planPrice = (p: Plan) =>
    fr ? formatPriceFr(p).replace(/ /g, "\u00a0") : formatPrice(p, p.price);
  const planImages = region === "us" ? US_PLAN_IMAGES : CA_PLAN_IMAGES;

  const [selectedId, setSelectedId] = useState<string>("month");
  // The triggers control the plan card below; Radix would point them at
  // Tabs.Content panels, which this section does not render.
  const tabsId = useId();
  const selectedPlan = plans.find((p) => p.id === selectedId) ?? plans[0];
  const monthly = plans.find((p) => p.id === "month")!;
  const yearly = plans.find((p) => p.id === "year")!;
  const yearlySaving = yearlySavingPercent(monthly, yearly);

  return (
    <section
      id="pricing"
      data-cta-location="pricing"
      className="w-full scroll-mt-28 px-4 pt-4 pb-4 sm:px-6 sm:pt-6 sm:pb-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Header */}
        <div className="mx-auto mb-6 max-w-2xl text-center">
          <p className="eyebrow">{fr ? "Tarifs" : "Pricing"}</p>
          <h2 className="mt-3 text-ink">
            {fr
              ? "Coûte moins qu'un reçu d'essence perdu par mois."
              : "Costs less than one lost gas receipt a month."}
          </h2>
          <p className="mt-4 text-body text-ink-60 sm:text-lead">
            {fr
              ? `Essayez-le gratuitement pendant ${TRIAL_DAYS} jours. L'essai commence à votre inscription, sans aucun renseignement de paiement.`
              : `Try it free for ${TRIAL_DAYS} days. The trial starts when you sign up, with no payment details needed.`}
          </p>
        </div>

        {/* Period toggle */}
        <TabsPrimitive.Root
          value={selectedId}
          onValueChange={setSelectedId}
          className="flex flex-col items-center"
        >
          <TabsPrimitive.List
            aria-label={fr ? "Période de facturation" : "Billing period"}
            // /ca and /fr below sm: three equal columns across the full width,
            // so the longer French labels never run off a phone.
            className={cn(
              "flex items-center gap-1 rounded-pill border border-hairline bg-white p-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]",
              region !== "us" && "max-sm:grid max-sm:w-full max-sm:grid-cols-3",
            )}
          >
            {plans.map((plan) => {
              const isActive = plan.id === selectedId;
              return (
                <TabsPrimitive.Trigger
                  key={plan.id}
                  value={plan.id}
                  id={`${tabsId}-tab-${plan.id}`}
                  aria-controls={`${tabsId}-panel`}
                  className={cn(
                    "block rounded-pill px-5 py-2.5 font-sans text-sm font-semibold outline-none transition-colors sm:px-6",
                    // Fixed 48px on phones: the saving sits on its own line.
                    region !== "us" &&
                      "max-sm:flex max-sm:h-12 max-sm:flex-col max-sm:items-center max-sm:justify-center max-sm:px-2 max-sm:py-0 max-sm:whitespace-nowrap",
                    fr && "max-[389px]:text-label max-[359px]:px-1",
                    isActive ? "bg-ink text-paper" : "text-ink-60 hover:text-ink",
                  )}
                >
                  {planName(plan)}
                  {/* Inline saving, Yearly only. Its 16px line box sits inside
                      the tab's 20px line, so the pill height is unchanged.
                      Template string, not cn(): tailwind-merge would drop
                      text-label as a "conflicting" colour. */}
                  {plan.id === "year" && yearlySaving > 0 && (
                    <span
                      className={`${region === "us" ? "ml-1.5" : "sm:ml-1.5"} ${fr ? "text-label max-[359px]:text-nav" : "text-label"} font-medium ${isActive ? "text-paper-60" : "text-ember-text"}`}
                    >
                      {fr ? "Économisez " : "Save "}
                      {yearlySaving}
                      {fr ? "\u00a0%" : "%"}
                    </span>
                  )}
                </TabsPrimitive.Trigger>
              );
            })}
          </TabsPrimitive.List>
        </TabsPrimitive.Root>

        {/* Card */}
        <div
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-tab-${selectedId}`}
          className="relative mx-auto mt-8 w-full max-w-xl overflow-hidden rounded-card border border-hairline bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.06)] sm:p-9 md:max-w-[780px] md:[container-type:inline-size]"
        >
          {/*
           * Peek-a-boo asset — z-0, sits behind the z-10 content layer.
           * From sm: anchored to bottom-right; overflow-hidden on the card
           * crops it. From md: sized from the card (see mascotStyle).
           * Below sm: a small 88px avatar in the top-right corner, beside the plan title and price, whose block reserves pr-12 for it
           * (see below). The 12px overhang only crops the images' white margin.
           * All three mascots are stacked in the same spot and crossfaded via
           * opacity (see the price block below for why: a key-remount fade-in
           * can only fade the incoming element IN, never fade the outgoing one
           * OUT, so it wasn't a true crossfade).
           */}
          {plans.map((plan) => (
            <img
              key={plan.id}
              // srcSet and sizes come first: React sets attributes in order, and
              // src alone would start fetching the fallback.
              sizes={planImages[plan.id].srcSet ? MASCOT_SIZES : undefined}
              srcSet={planImages[plan.id].srcSet}
              src={planImages[plan.id].src}
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
              // Plan art is 912x840 (US: other sizes, same ratio); h-auto
              // keeps the CSS width in charge, as before.
              width={912}
              height={840}
              style={mascotStyle(fr ? "fr" : region, plan.id)}
              className={cn(
                "pointer-events-none absolute top-6 -right-3 z-0 h-auto w-[5.5rem] select-none object-contain transition-opacity duration-300 sm:top-auto sm:bottom-0 sm:-right-40 sm:w-[30rem] md:right-0 md:h-(--mascot-h) md:w-auto md:translate-x-(--mascot-shift)",
                plan.id === selectedId ? "opacity-100" : "opacity-0",
              )}
            />
          ))}

          {/* Content layer — z-10 keeps text and CTA above the asset */}
          <div className="relative z-10">
            {/* Title + price. Below sm, pr-12 ends it at the mascot's left edge
                (card - 28px padding - 48px = card + 12px overhang - 88px); the
                period wraps under the price when the row runs out of room. */}
            <div className="pr-12 sm:pr-0">
              <h3 className="eyebrow">{planName(selectedPlan)}</h3>

              {/*
               * grid + col/row-start-1 stacks all three periods' price blocks in
               * the same cell, so the container's width/height is sized to the
               * WIDEST/TALLEST of the three (e.g. "CAD 129.99") at all times —
               * switching periods only crossfades opacity between them in place,
               * instead of resizing a single block to fit whichever price string
               * is currently rendered (which produced the horizontal jump).
               */}
              <div className="mt-3 grid">
                {plans.map((plan) => {
                  const isActive = plan.id === selectedId;
                  return (
                    <div
                      key={plan.id}
                      aria-hidden={!isActive}
                      className={cn(
                        "col-start-1 row-start-1 transition-opacity duration-300",
                        isActive ? "opacity-100" : "pointer-events-none opacity-0",
                      )}
                    >
                      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0">
                        <span className="font-display text-h2 font-semibold tracking-display whitespace-nowrap text-ink">
                          {planPrice(plan)}
                        </span>
                        <span className="font-sans text-body text-ink-60">{planPeriod(plan)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Divider — from sm, max-w-[60%] (from md, the list's width) keeps
                it in the text column, away from the peeking animal image; below sm
                the mascot is above it. */}
            <div className="my-6 h-px bg-ink-05 sm:max-w-[60%] md:max-w-[24rem]" />

            {/* Features — identical regardless of the selected period. From md
                every item fits on one line in a 384px column. From sm to md the
                mascot's box (480px wide, -right-40) starts 254px in from the card's
                inner edge and spans almost the whole list, so the list stops short
                of it: 502px of content - 284px, with 2px of slack. Below sm the
                mascot sits above the divider, so the list uses the full width. */}
            <ul className="flex flex-col gap-2.5 sm:max-w-[calc(100%-286px)] md:max-w-[24rem]">
              {features.map((f, i) => (
                <li key={f} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-pill bg-ink-05"
                    aria-hidden
                  >
                    <CheckIcon />
                  </span>
                  <span className="font-sans text-sm text-ink-80">
                    {f}
                    {/* The scan limit, right under "Unlimited receipt scanning". */}
                    {i === 0 && region !== "us" && (
                      <span className="block text-label text-ink-60">
                        {SCAN_LIMIT[fr ? "fr" : "en"]}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <StoreCTA region={region} />
            </div>
          </div>
        </div>

        <p className="mt-4 text-center font-sans text-sm text-ink-60">
          {fr
            ? `Tous les forfaits comprennent un essai gratuit de ${TRIAL_DAYS} jours · Annulez en tout temps · Prix en ${plans[0].currency}`
            : `All plans include a ${TRIAL_DAYS}-day free trial · Cancel anytime · Prices in ${plans[0].currency}`}
        </p>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      width="9"
      height="9"
      viewBox="0 0 24 24"
      fill="none"
      stroke="black"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}
