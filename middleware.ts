import { APP_URL, appUrl } from "./src/lib/external";
import { appLinkResponse } from "./src/lib/app-link";
import { US_SITE_ENABLED } from "./src/lib/us-site";

export const config = {
  matcher: [
    "/",
    "/app",
    "/login",
    "/signup",
    "/dashboard",
    "/dashboard/:path*",
    "/helpdesk",
    "/helpdesk/:path*",
    "/us/faq",
    "/us/contact",
    "/accountants",
    "/articles/how-long-keep-receipts-canada",
    "/articles/cra-receipt-rules-canadian-freelancer",
    "/articles/cra-acceptable-receipt-requirements",
    "/articles/what-receipts-do-i-need-for-taxes-canada",
    "/articles/receipt-organization-tips-canada",
    "/articles/self-employed-expense-report-template-canada",
    "/articles/year-round-tax-prep-canada",
    "/articles/tax-season-stress-freelancers-canada",
    "/articles/mileage-tracking-self-employed-2025-guide",
    "/articles/cra-mileage-logbook-requirements",
    "/articles/vehicle-expense-deductions-canada",
    "/articles/gst-hst-expense-tracking-canada",
    "/articles/input-tax-credits-canada-guide",
    "/articles/gst-hst-registration-threshold-canada",
    "/articles/pst-qst-freelancers-canada",
    "/articles/top-tax-deductions-canadian-self-employed-2025",
    "/articles/business-expense-categories-canada",
    "/articles/reimbursable-expenses-canada-freelancers",
    "/articles/freelancer-tax-mistakes-canada",
    "/articles/home-office-vs-coworking-expense-canada",
    "/articles/excel-vs-expense-app-canada",
    "/articles/manual-vs-automated-expense-tracking-canada",
    "/articles/tax-instalment-payments-canada-self-employed",
    "/us/articles/irs-mileage-rate-2025-self-employed",
    "/us/articles/self-employed-tax-deductions-us-2025",
  ],
};

/** Retired article slugs, merged into another article: old path -> new path. */
const MERGED_ARTICLES: Record<string, string> = {
  "/articles/how-long-keep-receipts-canada": "/articles/cra-receipt-rules-canada",
  "/articles/cra-receipt-rules-canadian-freelancer": "/articles/cra-receipt-rules-canada",
  "/articles/cra-acceptable-receipt-requirements": "/articles/cra-receipt-rules-canada",
  "/articles/what-receipts-do-i-need-for-taxes-canada": "/articles/cra-receipt-rules-canada",
  "/articles/receipt-organization-tips-canada": "/articles/expense-tracking-canada-freelancers",
  "/articles/self-employed-expense-report-template-canada":
    "/articles/expense-tracking-canada-freelancers",
  "/articles/year-round-tax-prep-canada": "/articles/expense-tracking-canada-freelancers",
  "/articles/tax-season-stress-freelancers-canada": "/articles/expense-tracking-canada-freelancers",
  "/articles/mileage-tracking-self-employed-2025-guide":
    "/articles/mileage-deduction-canada-freelancers",
  "/articles/cra-mileage-logbook-requirements": "/articles/mileage-deduction-canada-freelancers",
  "/articles/vehicle-expense-deductions-canada": "/articles/mileage-deduction-canada-freelancers",
  "/articles/gst-hst-expense-tracking-canada": "/articles/track-gst-hst-business-expenses",
  "/articles/input-tax-credits-canada-guide": "/articles/track-gst-hst-business-expenses",
  "/articles/gst-hst-registration-threshold-canada": "/articles/track-gst-hst-business-expenses",
  "/articles/pst-qst-freelancers-canada": "/articles/track-gst-hst-business-expenses",
  "/articles/top-tax-deductions-canadian-self-employed-2025":
    "/articles/self-employed-tax-deductions-canada",
  "/articles/business-expense-categories-canada": "/articles/self-employed-tax-deductions-canada",
  "/articles/reimbursable-expenses-canada-freelancers":
    "/articles/self-employed-tax-deductions-canada",
  "/articles/freelancer-tax-mistakes-canada": "/articles/self-employed-tax-deductions-canada",
  "/articles/home-office-vs-coworking-expense-canada":
    "/articles/home-office-deduction-canadian-freelancers",
  "/articles/excel-vs-expense-app-canada": "/articles/spreadsheet-vs-expense-app",
  "/articles/manual-vs-automated-expense-tracking-canada": "/articles/spreadsheet-vs-expense-app",
  "/articles/tax-instalment-payments-canada-self-employed":
    "/articles/freelancer-taxes-canada-guide",
  // US slugs that dropped their year when the guides were rewritten (2026-11-14).
  "/us/articles/irs-mileage-rate-2025-self-employed": "/us/articles/irs-mileage-rate-self-employed",
  "/us/articles/self-employed-tax-deductions-us-2025":
    "/us/articles/self-employed-tax-deductions-us",
};

/**
 * Addresses printed where they cannot be corrected: old path -> the page.
 * receipt-one.com/accountants is in the readme of every ZIP archive sent to an
 * accountant (mobile and portal exports) and was never a page of its own.
 */
const PRINTED_LINKS: Record<string, string> = {
  "/accountants": "/ca/accountants",
};

/** While the US site is on hold, its help pages send visitors to the shared ones. */
const US_ON_HOLD: Record<string, string> = {
  "/us/faq": "/faq",
  "/us/contact": "/contact",
};

/** Returns nothing to let the request through to the site. */
export default function middleware(request: Request): Response | undefined {
  const url = new URL(request.url);
  const { pathname } = url;

  // Auth and the signed-in product moved to the web app on its own origin.
  // Permanent redirects so old deep links, bookmarks and indexed URLs land
  // on the app rather than a 404 here. Query strings are carried across for
  // /login and /signup (e.g. ?ref= from a referral link).
  // The smart app link on the QR code: phones to their store, the rest to
  // pricing. 302 + noindex, so it is never cached as a page or indexed.
  if (pathname === "/app") return appLinkResponse(request);
  if (pathname === "/login" || pathname === "/signup") {
    return Response.redirect(appUrl(pathname) + url.search, 301);
  }
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    return Response.redirect(APP_URL, 301);
  }
  // The staff helpdesk (support tickets + idea moderation) now lives in the
  // web portal; support requests and ideas are stored in Firestore there.
  if (pathname === "/helpdesk" || pathname.startsWith("/helpdesk/")) {
    return Response.redirect(appUrl("/support"), 301);
  }
  // A retired article's content now lives in another guide; send links and
  // indexed URLs there permanently instead of to the not-found page. The same
  // goes for an address printed in a file we can no longer change.
  const movedTo = MERGED_ARTICLES[pathname] ?? PRINTED_LINKS[pathname.replace(/\/$/, "")];
  if (movedTo) {
    url.pathname = movedTo;
    return Response.redirect(url.toString(), 301);
  }

  // On hold: temporary, so nothing remembers it once the US site is back.
  const usHelpPage = US_ON_HOLD[pathname.replace(/\/$/, "")];
  if (usHelpPage) {
    if (US_SITE_ENABLED) return undefined;
    url.pathname = usHelpPage;
    return Response.redirect(url.toString(), 307);
  }

  // The bare root is never a page of its own. /ca is the canonical version
  // (and the hreflang x-default); US visitors go to /us (only while
  // the US site is enabled, src/lib/us-site.ts), and Canadian
  // visitors whose browser prefers French go to /fr. Country alone never
  // picks French: a Canadian with an English (or any non-French) browser
  // still lands on /ca. Temporary (302), because the target depends on the
  // visitor: a permanent redirect would let caches and crawlers pin one
  // region's answer onto "/". Vary tells caches the answer depends on both
  // headers.
  const country = request.headers.get("x-vercel-ip-country");
  const prefersFrench =
    country === "CA" && preferredLanguage(request.headers.get("accept-language")) === "fr";
  url.pathname = US_SITE_ENABLED && country === "US" ? "/us" : prefersFrench ? "/fr" : "/ca";
  return new Response(null, {
    status: 302,
    headers: { Location: url.toString(), Vary: "Accept-Language, X-Vercel-IP-Country" },
  });
}

/**
 * "fr" when French ranks above English in an Accept-Language header,
 * otherwise "en" (also for a missing header or neither language listed).
 * Ties keep header order, as browsers list the preferred language first.
 * e.g. "fr-CA,fr;q=0.9,en;q=0.8" -> fr; "en-CA,fr;q=0.9" -> en.
 */
export function preferredLanguage(header: string | null): "en" | "fr" {
  if (!header) return "en";
  let best: { lang: "en" | "fr"; q: number } | null = null;
  for (const part of header.split(",")) {
    const [tag, ...params] = part.trim().toLowerCase().split(";");
    const primary = tag.split("-")[0];
    if (primary !== "en" && primary !== "fr") continue;
    const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const q = qParam ? Number(qParam.slice(2)) : 1;
    if (!Number.isFinite(q) || q <= 0) continue;
    if (!best || q > best.q) best = { lang: primary, q };
  }
  return best?.lang ?? "en";
}
