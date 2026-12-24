/**
 * Stands in for src/lib/us-site.ts (esbuild `alias`) in tests of the full US
 * pages, so they keep covering that code while US_SITE_ENABLED is false.
 */
export { US_COMING_SOON, US_COMING_SOON_LINK } from "../../src/lib/us-site";
export const US_SITE_ENABLED = true;
