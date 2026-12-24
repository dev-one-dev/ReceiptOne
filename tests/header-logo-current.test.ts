import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

/**
 * aria-current="page" in the shared header: the logo carries it only on the
 * home page it links to (/ca, /fr, /us), not on the pages below it, and a nav
 * item that is a page of its own carries it only there. Query strings
 * (campaign links) make no difference.
 */
const DIR = resolve("node_modules/.cache/header-logo-current-test");
const OUT = resolve(DIR, "render.mjs");
mkdirSync(DIR, { recursive: true });

await build({
  stdin: {
    contents: `
      import { renderToString } from "react-dom/server";
      import { createElement } from "react";
      import {
        RouterProvider, createMemoryHistory, createRootRoute, createRoute, createRouter,
      } from "@tanstack/react-router";
      import { Header } from "@/components/site/Header";

      export async function render(path) {
        const root = createRootRoute();
        const any = createRoute({ getParentRoute: () => root, path: "$", component: Header });
        const router = createRouter({
          routeTree: root.addChildren([any]),
          history: createMemoryHistory({ initialEntries: [path] }),
        });
        await router.load();
        return renderToString(createElement(RouterProvider, { router }));
      }
    `,
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  // The full US pages, also while /us is on hold (src/lib/us-site.ts).
  alias: { "@/lib/us-site": resolve("tests/lib/us-site-on.ts"), "@": resolve("src") },
  bundle: true,
  packages: "external",
  jsx: "automatic",
  loader: { ".svg": "dataurl", ".png": "dataurl", ".webp": "dataurl" },
  format: "esm",
  platform: "node",
  outfile: OUT,
  logLevel: "silent",
});
const { render } = (await import(pathToFileURL(OUT).href)) as {
  render: (path: string) => Promise<string>;
};

const anchors = (html: string) => [...html.matchAll(/<a\s[^>]*>/g)].map((m) => m[0]);
const logoOf = (html: string) => {
  const logos = anchors(html).filter((a) => a.includes('aria-label="ReceiptOne"'));
  assert.equal(logos.length, 1, "one header logo link");
  return logos[0];
};
const isCurrent = (a: string) => a.includes('aria-current="page"');

test("header logo: aria-current on the locale's home page, query string or not", async () => {
  for (const home of ["/ca", "/fr", "/us"])
    for (const path of [home, `${home}?utm_source=newsletter`]) {
      const logo = logoOf(await render(path));
      assert.ok(logo.includes(`href="${home}"`), `${path}: logo links to ${home}`);
      assert.ok(isCurrent(logo), `${path}: logo is the current page`);
    }
});

test("header logo: no aria-current on any other page", async () => {
  for (const [path, home] of [
    ["/articles", "/ca"],
    ["/articles/cra-receipt-rules-canada", "/ca"],
    ["/ca/accountants", "/ca"],
    ["/ca/integrations/quickbooks", "/ca"],
    ["/fr/articles", "/fr"],
    ["/fr/comptables", "/fr"],
    ["/us/articles", "/us"],
    ["/us/faq", "/us"],
  ]) {
    const logo = logoOf(await render(path));
    assert.ok(logo.includes(`href="${home}"`), `${path}: logo links to ${home}`);
    assert.doesNotMatch(logo, /aria-current/, path);
  }
});

test("header nav: the Integrations item is current on its own page only", async () => {
  const item = async (path: string, href: string) => {
    const found = anchors(await render(path)).filter((a) => a.includes(`href="${href}"`));
    // The language switcher also links here; it has an hreflang.
    const nav = found.filter((a) => !/hreflang/i.test(a));
    assert.ok(nav.length > 0, `${path}: nav item renders`);
    return nav.every(isCurrent);
  };
  for (const href of ["/ca/integrations", "/fr/integrations"]) {
    assert.equal(await item(href, href), true, href);
    assert.equal(await item(`${href}?utm_source=x`, href), true, `${href} with a query`);
    assert.equal(await item(`${href}/quickbooks`, href), false, `${href}/quickbooks`);
    assert.equal(await item(href.replace("/integrations", ""), href), false, "home");
  }
});
