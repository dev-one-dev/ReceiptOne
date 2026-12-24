import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import { loadArticleRenderer, pageText, type Head } from "./lib/render-articles.ts";

/**
 * The US site while US_SITE_ENABLED (src/lib/us-site.ts) is false: /us is a
 * short noindexed holding page, the guides stay live and indexable with one
 * "coming soon" note and no promotion of the US product, and /us, /us/faq and
 * /us/contact are in no hreflang set and not in the sitemap. The redirects are
 * in tests/middleware-redirects.test.ts. Skipped once the site is back on; the
 * full US pages are covered, on or off, by the suites that build with
 * tests/lib/us-site-on.ts.
 */
const skip = !/US_SITE_ENABLED: boolean = false/.test(readFileSync("src/lib/us-site.ts", "utf8"));

const ORIGIN = "https://receipt-one.com";
const NOTE = "ReceiptOne for the US is coming soon.";
/** Trial and sign-up, stores, the QR code, US prices, and the old US pages. */
const PROMO =
  /\/signup|free trial|apps\.apple\.com|play\.google\.com|\/app\?|USD|\$\d+\.99|\/us\/?#|\/us\/(faq|contact)|IRS-ready report/i;

const DIR = resolve("node_modules/.cache/us-on-hold-test");
const OUT = resolve(DIR, "render.mjs");
mkdirSync(DIR, { recursive: true });
await build({
  stdin: {
    contents: `
      import { renderToString } from "react-dom/server";
      import { createElement } from "react";
      import {
        RouterProvider, createMemoryHistory, createRootRoute, createRouter,
      } from "@tanstack/react-router";
      import { Route as Us } from "@/routes/us/index";
      import { Route as UsFaq } from "@/routes/us/faq";
      import { Route as UsContact } from "@/routes/us/contact";
      export { hreflangAlternates, canadianPageOf } from "@/lib/locales";
      export const head = () => Us.options.head({});
      export const helpRoutes = { "/faq": UsFaq, "/contact": UsContact };
      export async function render() {
        const root = createRootRoute();
        const us = Us.update({ id: "/us/", path: "/us/", getParentRoute: () => root });
        const router = createRouter({
          routeTree: root.addChildren([us]),
          history: createMemoryHistory({ initialEntries: ["/us"] }),
        });
        await router.load();
        return renderToString(createElement(RouterProvider, { router }));
      }
    `,
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  alias: { "@": resolve("src") },
  plugins: [
    {
      name: "raw",
      setup(b) {
        b.onResolve({ filter: /\?raw$/ }, (a) => ({
          path: resolve("src", a.path.slice(2).replace(/\?raw$/, "")),
          namespace: "raw",
        }));
        b.onLoad({ filter: /.*/, namespace: "raw" }, (a) => ({
          contents: readFileSync(a.path, "utf8"),
          loader: "text",
        }));
      },
    },
  ],
  bundle: true,
  packages: "external",
  jsx: "automatic",
  loader: {
    ".svg": "dataurl",
    ".png": "dataurl",
    ".webp": "dataurl",
    ".jpg": "dataurl",
    ".jpeg": "dataurl",
    ".mp4": "empty",
    ".webm": "empty",
  },
  format: "esm",
  platform: "node",
  outfile: OUT,
  logLevel: "silent",
});
const mod = (await import(pathToFileURL(OUT).href)) as {
  render: () => Promise<string>;
  head: () => Head;
  helpRoutes: Record<string, { options: { beforeLoad: () => void } }>;
  hreflangAlternates: (ca: string) => { hrefLang: string; path: string }[];
  canadianPageOf: (path: string) => string | null;
};

test("us on hold: /us is the holding page, with nothing that sells", { skip }, async () => {
  // Inlined images are base64 here, which can spell anything.
  const html = (await mod.render()).replace(/src(?:Set)?="data:[^"]*"/g, "");
  const text = pageText(html);
  assert.match(html, /<h1[^>]*>ReceiptOne for the US is coming soon\.<\/h1>/);
  assert.ok(
    text.includes(
      "We're working on a version built for US taxes. ReceiptOne is available in Canada today.",
    ),
  );
  assert.match(html, /<a href="\/ca"[^>]*>See the Canadian version/);
  assert.match(html, /<a href="\/us\/articles"[^>]*>Read our US tax guides/);
  assert.match(html, /alt="Eagle mascot/);
  assert.equal(PROMO.exec(html)?.[0], undefined);
  assert.doesNotMatch(html, /<form|<input/);
  // Header and footer: straight to the shared help pages, log in kept.
  for (const href of ["/faq", "/contact", "/terms", "/privacy"])
    assert.ok(html.includes(`href="${href}"`), href);
  assert.match(html, />Log in</);
});

test("us on hold: /us head", { skip }, () => {
  const { meta = [], links, scripts } = mod.head();
  const named = (name: string) => meta.filter((m) => m.name === name).map((m) => m.content);
  assert.equal(meta.find((m) => m.title)?.title, "ReceiptOne for the US: Coming Soon");
  assert.deepEqual(named("description"), [
    "A US version of ReceiptOne is on the way. The receipt and mileage tracker is available in Canada today.",
  ]);
  assert.deepEqual(named("robots"), ["noindex, follow"]);
  assert.deepEqual(links, [{ rel: "canonical", href: `${ORIGIN}/us` }]);
  assert.equal(scripts, undefined, "no JSON-LD of its own");
});

test("us on hold: in-app navigation to the US help pages redirects too", { skip }, () => {
  for (const [to, route] of Object.entries(mod.helpRoutes))
    assert.throws(
      () => route.options.beforeLoad(),
      (e: { status?: number; options?: { to?: string } }) =>
        e.status === 307 && e.options?.to === to,
    );
});

test("us on hold: hreflang names the US guides index and nothing else", { skip }, () => {
  for (const ca of ["/ca", "/faq", "/contact"])
    assert.deepEqual(
      mod.hreflangAlternates(ca).map((a) => a.hrefLang),
      ["en-CA", "fr-CA", "x-default"],
      ca,
    );
  assert.ok(mod.hreflangAlternates("/articles").some((a) => a.path === "/us/articles"));
  assert.equal(mod.canadianPageOf("/us/articles"), "/articles");
  const sitemap = readFileSync("public/sitemap.xml", "utf8");
  assert.doesNotMatch(sitemap, /receipt-one\.com\/us(\/faq|\/contact)?["<]/);
});

test("us on hold: llms.txt has no US prices, claims or retired links", { skip }, () => {
  const llms = readFileSync("public/llms.txt", "utf8");
  assert.ok(llms.includes(NOTE));
  assert.doesNotMatch(llms, /USD|IRS-ready|apple\.com\/us\/|\/us\)|\/us\/(faq|contact)/);
});

const articles = await loadArticleRenderer<{
  US_ARTICLES: { slug: string; receiptOneHelps?: { items: string[] } }[];
}>("us-on-hold-art");

test("us on hold: guides carry one note linking to /ca and no US promotion", { skip }, async () => {
  const pages: [string, string][] = [
    ["/us/articles", (await articles.render("/us/articles/", "/us/articles", {})).html],
  ];
  for (const { slug } of articles.US_ARTICLES) {
    const path = `/us/articles/${slug}`;
    pages.push([path, (await articles.render("/us/articles/$slug", path, { slug })).html]);
  }
  // The box's bullets stay in articles.us.ts, but on no page while on hold.
  const bullets = articles.US_ARTICLES.flatMap((a) => a.receiptOneHelps?.items ?? []);
  assert.ok(bullets.length > 0);
  for (const [path, raw] of pages) {
    const text = pageText(raw);
    const html = raw.replace(/src(?:Set)?="data:[^"]*"/g, "");
    assert.equal(html.split("data-us-coming-soon").length - 1, 1, `${path} has one note`);
    assert.match(html, /href="\/ca"[^>]*>See the Canadian version</, path);
    assert.equal(PROMO.exec(html)?.[0], undefined, path);
    assert.doesNotMatch(html, /data-receiptone-helps|How ReceiptOne helps/, path);
    for (const item of bullets) assert.ok(!text.includes(item), `${path}: ${item}`);
    assert.doesNotMatch(html, />See pricing|>See how ReceiptOne works/, path);
  }
});
