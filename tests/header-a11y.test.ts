import { test } from "node:test";
import assert from "node:assert/strict";
import { loadArticleRenderer } from "./lib/render-articles.ts";

/**
 * Header and footer accessibility, from the 2026-12-19 SEO pass on
 * /articles/cra-mileage-rate-canada (claude-seo page_checks and Lighthouse):
 * - label-content-name-mismatch: the region button shows "CA" or "US", so its
 *   accessible name must contain that text ("CA, Change region").
 * - control-images-missing-alt: the logo mark inside the home link and the
 *   footer's back-to-top button is not aria-hidden and keeps its alt text
 *   (tests/img-alt.test.ts keeps it non-empty for Bing); the controls'
 *   aria-labels still name them.
 */
const mod = await loadArticleRenderer<Record<string, unknown>>("header-a11y-test");
const page = await mod.render("/articles/$slug", "/articles/cra-mileage-rate-canada", {
  slug: "cra-mileage-rate-canada",
});

test("header a11y: region button's accessible name contains its visible text", () => {
  const buttons = [...page.html.matchAll(/<button[^>]*aria-haspopup="menu"[^>]*>/g)].map(
    (m) => m[0],
  );
  assert.ok(buttons.length > 0, "region button renders");
  for (const b of buttons) assert.match(b, /aria-label="CA, Change region"/, b);
});

test("header a11y: logo mark images are exposed with alt text inside labelled controls", () => {
  const logos = [...page.html.matchAll(/<img[^>]*alt="ReceiptOne logo"[^>]*>/g)].map((m) => m[0]);
  assert.equal(logos.length, 2, "header and footer");
  for (const img of logos) {
    assert.match(img, /\salt="ReceiptOne logo"/, img);
    assert.doesNotMatch(img, /aria-hidden/, img);
  }
  // The home link still names itself.
  assert.match(page.html, /<a[^>]*aria-label="ReceiptOne"[^>]*><img[^>]*alt="ReceiptOne logo"/);
});

test('article CTA strip: descriptive link text, no generic "Learn more"', () => {
  assert.doesNotMatch(page.html, />\s*Learn more\s*</);
  assert.match(page.html, />See how ReceiptOne works</);
});
