/**
 * The one switch for the US site. Pure, so middleware.ts, the routes and the
 * build scripts (sitemap, llms.txt) all read it.
 *
 * false: "Coming soon". /us is a short holding page (noindex), /us/faq and
 * /us/contact redirect (307) to /faq and /contact, "/" never goes to /us, USA
 * is disabled in the region menu, and the US guides stay live without any
 * promotion of the US product.
 * true: the full US site is back, exactly as it was.
 *
 * After changing it, run `npm run sitemap && npm run llms` and commit the two
 * generated files. Tests of the full US pages build with this module swapped
 * for tests/lib/us-site-on.ts, so they keep guarding the code while it is off.
 */
export const US_SITE_ENABLED: boolean = false;

/** The holding line, shown on /us, in the US footer and in the US guides. */
export const US_COMING_SOON = "ReceiptOne for the US is coming soon.";
/** The link beside it. */
export const US_COMING_SOON_LINK = { label: "See the Canadian version", href: "/ca" } as const;
