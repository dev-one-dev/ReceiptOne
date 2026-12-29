/**
 * Subscription plans per region -- the single source for prices. The Pricing
 * section renders these, and the SoftwareApplication JSON-LD offers, page
 * descriptions and public/llms.txt (scripts/generate-llms.mjs) read them, so
 * a price change here reaches all of them.
 *
 * No React imports -- pure data, so build scripts can bundle it.
 */
export type PricingRegion = "ca" | "us";

export interface Plan {
  id: "week" | "month" | "year";
  name: string;
  price: string;
  period: string;
  currency: "CAD" | "USD";
}

/** Free trial length, in days, on every plan. */
export const TRIAL_DAYS = 7;

export const CA_PLANS: Plan[] = [
  { id: "week", name: "Weekly", price: "3.99", period: "/ week", currency: "CAD" },
  { id: "month", name: "Monthly", price: "9.99", period: "/ month", currency: "CAD" },
  { id: "year", name: "Yearly", price: "99.99", period: "/ year", currency: "CAD" },
];

export const US_PLANS: Plan[] = [
  { id: "week", name: "Weekly", price: "2.99", period: "/ week", currency: "USD" },
  { id: "month", name: "Monthly", price: "7.99", period: "/ month", currency: "USD" },
  { id: "year", name: "Yearly", price: "79.99", period: "/ year", currency: "USD" },
];

export function getPlans(region: PricingRegion): Plan[] {
  return region === "us" ? US_PLANS : CA_PLANS;
}

export function getPlan(region: PricingRegion, id: Plan["id"]): Plan {
  return getPlans(region).find((p) => p.id === id)!;
}

/** "CAD 9.99" / "$9.99" -- the format the Pricing cards display. */
export function formatPrice(plan: Plan, price: string = plan.price): string {
  return plan.currency === "CAD" ? `CAD ${price}` : `$${price}`;
}

/**
 * All billing durations grant the same single "premium" RevenueCat
 * entitlement (see src/integrations/entitlement.ts) — Weekly, Monthly,
 * and Yearly are identical in features. Only price, period, and discount
 * differ, so the feature list is shared and shown once regardless of the
 * selected period.
 */
export const CA_FEATURES = [
  "Unlimited receipt scanning",
  "Forward e-mail receipts",
  "Expense & mileage tracking",
  "GST / HST / PST / QST tracking",
  "CRA-ready expense reports",
  "Multi-device sync",
  "In-app support",
  "iOS, Android and web apps",
  "Telegram bot for quick reports",
  "Home office expenses",
  "GST/HST return worksheet",
  "Tax deadline calendar",
  "Send to QuickBooks, Xero and FreshBooks",
];

/**
 * The server's scan caps per account, shown under "Unlimited receipt
 * scanning" on /ca, /fr and /us. Portal functions/src/limits.ts: scanPerDay 300,
 * scanPerHour 120, shared by the apps, the Telegram bot and e-mailed receipts.
 */
export const SCAN_LIMIT = {
  en: "Up to 300 scans a day, 120 an hour",
  fr: "Jusqu'à 300 par jour, 120 par heure",
} as const;

/** CA_FEATURES as the JSON-LD `featureList` words it: the first item with its limit. */
export const CA_FEATURES_SCHEMA = [
  "Unlimited receipt scanning (up to 300 scans a day, 120 an hour)",
  ...CA_FEATURES.slice(1),
];

/** French copy of CA_FEATURES, item for item (the /fr pricing cards and schema). */
export const CA_FEATURES_FR = [
  "Numérisation de reçus illimitée",
  "Transfert des reçus par courriel",
  "Suivi des dépenses et du kilométrage",
  "Suivi de la TPS / TVH / TVP / TVQ",
  "Rapports de dépenses prêts pour l'ARC",
  "Synchronisation multiappareil",
  "Assistance dans l'application",
  "Applications iOS, Android et Web",
  "Bot Telegram pour des rapports rapides",
  "Dépenses de bureau à domicile",
  "Feuille de travail de déclaration de TPS/TVH",
  "Calendrier des échéances fiscales",
  "Envoi vers QuickBooks, Xero et FreshBooks",
];

/** CA_FEATURES_FR for the JSON-LD on /fr, like CA_FEATURES_SCHEMA. */
export const CA_FEATURES_SCHEMA_FR = [
  "Numérisation de reçus illimitée (jusqu'à 300 par jour, 120 par heure)",
  ...CA_FEATURES_FR.slice(1),
];

export const US_FEATURES = [
  "Unlimited receipt scanning",
  "Forward e-mail receipts",
  "Expense & mileage tracking",
  "Sales tax tracking",
  "IRS-ready expense reports",
  "Multi-device sync",
  "In-app support",
  "iOS, Android and web apps",
  "Telegram bot for quick reports",
  "Home office expenses",
];

export function getPlanFeatures(region: PricingRegion): string[] {
  return region === "us" ? US_FEATURES : CA_FEATURES;
}

/** "9,99 $ CA" -- the Canadian French way to write a CAD price. */
export function formatPriceFr(plan: Plan, price: string = plan.price): string {
  return `${price.replace(".", ",")} $ CA`;
}

/**
 * "CAD 9.99/month, 7 days free." -- the short price line in meta descriptions.
 * `lang: "fr"` (Canada only): "9,99 $ CA/mois, 7 jours gratuits."
 */
export function priceSummary(region: PricingRegion, lang: "en" | "fr" = "en"): string {
  const plan = getPlan(region, "month");
  return lang === "fr" && region === "ca"
    ? `${formatPriceFr(plan)}/mois, ${TRIAL_DAYS} jours gratuits.`
    : `${formatPrice(plan)}/month, ${TRIAL_DAYS} days free.`;
}
