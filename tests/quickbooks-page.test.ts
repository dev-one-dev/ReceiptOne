import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build, type Plugin } from "esbuild";

/**
 * /ca/integrations/quickbooks and /fr/integrations/quickbooks: the routes
 * render, carry the agreed title, H1 and meta description, emit the EN/FR
 * hreflang pair with x-default, WebPage + BreadcrumbList + FAQPage JSON-LD
 * (the WebPage about the SoftwareApplication of /ca or /fr by @id), are in
 * the sitemap with lastmod 2026-12-23, and are linked from the landing card,
 * the FAQ answer, the QuickBooks guide and the footer. /us gets none of it.
 */

const DIR = resolve("node_modules/.cache/qbo-test");
const OUT = resolve(DIR, "render.mjs");
mkdirSync(DIR, { recursive: true });

const rawImports: Plugin = {
  name: "raw",
  setup(b) {
    b.onResolve({ filter: /\?raw$/ }, (args) => ({
      path: args.path.startsWith("@/")
        ? resolve("src", args.path.slice(2).replace(/\?raw$/, ""))
        : resolve(args.resolveDir, args.path.replace(/\?raw$/, "")),
      namespace: "raw",
    }));
    b.onLoad({ filter: /.*/, namespace: "raw" }, (args) => ({
      contents: readFileSync(args.path, "utf8"),
      loader: "text",
    }));
  },
};

await build({
  stdin: {
    contents: `
      import { renderToString } from "react-dom/server";
      import { createElement } from "react";
      import {
        RouterProvider, createMemoryHistory, createRootRoute, createRouter,
      } from "@tanstack/react-router";
      import { Route as QboEn } from "@/routes/ca/integrations/quickbooks";
      import { Route as QboFr } from "@/routes/fr/integrations/quickbooks";
      import { Route as Ca } from "@/routes/ca/index";
      import { Route as Fr } from "@/routes/fr/index";
      import { Route as Us } from "@/routes/us/index";
      export { QBO_COPY, QBO_SEO } from "@/lib/quickbooks-page";
      export { softwareApplicationJsonLd } from "@/lib/seo";

      const now = "2026-12-21T18:00:00Z";
      const ROUTES = {
        "/ca/integrations/quickbooks": [QboEn, () => ({ now })],
        "/fr/integrations/quickbooks": [QboFr, () => ({ now })],
        "/ca/": [Ca, () => ({ now, roadmap: null })],
        "/fr/": [Fr, () => ({ now, roadmap: null })],
        "/us/": [Us, () => null],
      };

      export function head(routeId) {
        return ROUTES[routeId][0].options.head({});
      }

      export async function render(routeId, path) {
        const root = createRootRoute();
        const children = Object.entries(ROUTES).map(([p, [r, loader]]) =>
          r.update({ id: p, path: p, getParentRoute: () => root, loader }));
        const router = createRouter({
          routeTree: root.addChildren(children),
          history: createMemoryHistory({ initialEntries: [path] }),
        });
        await router.load();
        const match = router.state.matches.at(-1);
        return {
          matched: !!match && match.routeId === routeId && match.status === "success",
          html: renderToString(createElement(RouterProvider, { router })),
        };
      }
    `,
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  // The full US pages, also while /us is on hold (src/lib/us-site.ts).
  alias: { "@/lib/us-site": resolve("tests/lib/us-site-on.ts"), "@": resolve("src") },
  plugins: [rawImports],
  bundle: true,
  packages: "external",
  jsx: "automatic",
  loader: { ".svg": "dataurl", ".png": "dataurl", ".webp": "dataurl", ".mp4": "dataurl" },
  format: "esm",
  platform: "node",
  outfile: OUT,
  logLevel: "silent",
});

type Head = {
  meta: Record<string, string>[];
  links: { rel: string; href: string; hrefLang?: string }[];
  scripts: { children: string }[];
};
type Copy = {
  h1: string;
  lead: string;
  sections: { blocks: { text?: string; items?: string[] }[] }[];
  faq: { items: { q: string; a: string }[] };
};
const mod = (await import(pathToFileURL(OUT).href)) as {
  render: (routeId: string, path: string) => Promise<{ matched: boolean; html: string }>;
  head: (routeId: string) => Head;
  QBO_COPY: Record<"en" | "fr", Copy>;
  QBO_SEO: Record<"en" | "fr", { title: string; description: string }>;
  softwareApplicationJsonLd: (region: "ca" | "us", lang?: "en" | "fr") => Record<string, unknown>;
};

const ORIGIN = "https://receipt-one.com";
const PAGES = [
  {
    lang: "en" as const,
    path: "/ca/integrations/quickbooks",
    title: "Receipt Scanner for QuickBooks Online, Canada | ReceiptOne",
    h1: "Send receipts to QuickBooks Online, with GST/HST in place",
    home: "/ca",
  },
  {
    lang: "fr" as const,
    path: "/fr/integrations/quickbooks",
    title: "Numériseur de reçus pour QuickBooks Online | ReceiptOne",
    h1: "Vos reçus dans QuickBooks Online, TPS/TVH et TVQ comprises",
    home: "/fr",
  },
];

const decode = (s: string) =>
  s
    .replace(/<!-- -->/g, "")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
const ld = (h: Head) => h.scripts.map((s) => JSON.parse(s.children));
const textOf = (c: Copy) =>
  [
    c.lead,
    ...c.sections.flatMap((s) => s.blocks.flatMap((b) => [b.text ?? "", ...(b.items ?? [])])),
    ...c.faq.items.flatMap((i) => [i.q, i.a]),
  ].join(" ");

test("qbo page: routes render with title, one H1, meta description and canonical", async () => {
  for (const p of PAGES) {
    const { matched, html } = await mod.render(p.path, p.path);
    assert.ok(matched, `${p.path} renders`);
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1]));
    assert.deepEqual(h1s, [p.h1], `${p.path} one H1`);
    const h = mod.head(p.path);
    assert.equal(h.meta.find((m) => "title" in m)?.title, p.title);
    const desc = h.meta.find((m) => m.name === "description")!.content;
    assert.ok(desc.length <= 155, `${p.path} description ${desc.length} <= 155`);
    assert.match(desc, p.lang === "fr" ? /7 jours gratuits\.$/ : /7 days free\.$/);
    assert.deepEqual(
      h.links.filter((l) => l.rel === "canonical").map((l) => l.href),
      [ORIGIN + p.path],
    );
  }
});

test("qbo page: EN/FR hreflang pair with x-default on both pages", () => {
  const want = [
    { hrefLang: "en-CA", href: `${ORIGIN}/ca/integrations/quickbooks` },
    { hrefLang: "fr-CA", href: `${ORIGIN}/fr/integrations/quickbooks` },
    { hrefLang: "x-default", href: `${ORIGIN}/ca/integrations/quickbooks` },
  ];
  for (const p of PAGES) {
    const alt = mod
      .head(p.path)
      .links.filter((l) => l.rel === "alternate")
      .map(({ hrefLang, href }) => ({ hrefLang, href }));
    assert.deepEqual(
      [...alt].sort((a, b) => a.hrefLang!.localeCompare(b.hrefLang!)),
      [...want].sort((a, b) => a.hrefLang.localeCompare(b.hrefLang)),
      `${p.path} hreflang`,
    );
  }
});

test("qbo page: WebPage, BreadcrumbList and FAQPage JSON-LD; WebPage refers to the app by @id", async () => {
  for (const p of PAGES) {
    const nodes = ld(mod.head(p.path));
    assert.deepEqual(nodes.map((n) => n["@type"]).sort(), ["BreadcrumbList", "FAQPage", "WebPage"]);
    const page = nodes.find((n) => n["@type"] === "WebPage");
    const appId = mod.softwareApplicationJsonLd("ca", p.lang)["@id"];
    assert.equal(appId, `${ORIGIN}${p.home}#software`);
    assert.deepEqual(page.about, { "@id": appId });
    assert.equal(page.url, ORIGIN + p.path);
    assert.equal(page.inLanguage, p.lang === "fr" ? "fr-CA" : "en-CA");
    const crumbs = nodes.find((n) => n["@type"] === "BreadcrumbList").itemListElement;
    assert.deepEqual(
      crumbs.map((c: { item: string }) => c.item),
      [ORIGIN + p.home, `${ORIGIN}${p.home}/integrations`, ORIGIN + p.path],
    );
    // The FAQ JSON-LD is the FAQ on the page, question for question.
    const faq = nodes.find((n) => n["@type"] === "FAQPage").mainEntity;
    const copy = mod.QBO_COPY[p.lang];
    assert.ok(faq.length >= 3 && faq.length <= 5, `${p.path} 3-5 questions`);
    assert.deepEqual(
      faq.map((q: { name: string; acceptedAnswer: { text: string } }) => [
        q.name,
        q.acceptedAnswer.text,
      ]),
      copy.faq.items.map((i) => [i.q, i.a]),
    );
    const { html } = await mod.render(p.path, p.path);
    for (const i of copy.faq.items)
      assert.ok(decode(html).includes(i.q), `${p.path} shows "${i.q}"`);
  }
  // /us carries no @id and no featureList: unchanged.
  const us = mod.softwareApplicationJsonLd("us");
  assert.equal(us["@id"], undefined);
});

test("qbo page: content length and wording", () => {
  for (const p of PAGES) {
    const text = textOf(mod.QBO_COPY[p.lang]);
    const words = text.split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 600, `${p.path} has ${words} words of its own`);
    assert.ok(
      !/—|two-way|real-time|bidirectionnel|temps réel|Plaid|Wealthsimple|learn more|en savoir plus/i.test(
        text,
      ),
      `${p.path} wording`,
    );
  }
  const en = textOf(mod.QBO_COPY.en);
  for (const phrase of [
    "receipt scanner for QuickBooks Online",
    "send receipts to QuickBooks",
    "Mark bills as paid",
    "Journal entry for receipts with recoverable tax",
    "PST is booked as part of the cost",
    "QuickBooks transactions are not imported",
    "within about 15 minutes",
    "CAD or USD",
    "personal receipts are never sent",
  ])
    assert.ok(en.includes(phrase), `en has "${phrase}"`);
  const fr = textOf(mod.QBO_COPY.fr);
  for (const phrase of [
    "application de reçus pour QuickBooks Online",
    "vos reçus numérisés",
    "Marquer les factures à payer comme payées",
    "La TVP est comptée dans le coût",
    "Les transactions QuickBooks ne sont pas importées",
    "CAD ou l'USD",
  ])
    assert.ok(fr.includes(phrase), `fr has "${phrase}"`);
});

test("qbo page: links back to home, pricing and the FAQ, none with generic text", async () => {
  for (const p of PAGES) {
    const { html } = await mod.render(p.path, p.path);
    for (const href of [
      p.home,
      `${p.home}#pricing`,
      p.lang === "fr" ? "/fr/faq#faq-accounting-software" : "/faq#faq-accounting-software",
    ])
      assert.ok(html.includes(`href="${href}"`), `${p.path} links to ${href}`);
    assert.ok(!/>\s*(learn more|en savoir plus|click here)\s*</i.test(html), `${p.path} anchors`);
  }
});

test("qbo page: linked from the landing card, the footer, the FAQ answer and the guide", async () => {
  for (const [routeId, path, target] of [
    ["/ca/", "/ca", "/ca/integrations/quickbooks"],
    ["/fr/", "/fr", "/fr/integrations/quickbooks"],
  ] as const) {
    const { html } = await mod.render(routeId, path);
    const count = html.split(`href="${target}"`).length - 1;
    // Integrations card and FAQ answer (landing Integrations group).
    assert.ok(count >= 2, `${path} links to ${target} ${count} times`);
  }
  const { html: us } = await mod.render("/us/", "/us");
  assert.ok(!us.includes("integrations/quickbooks"), "/us does not link to the page");
  const articles = readFileSync("src/lib/articles.ts", "utf8");
  assert.ok(articles.includes('href: "/ca/integrations/quickbooks"'), "QuickBooks guide links");
});

test("qbo page: both pages in the sitemap with lastmod 2026-12-23 and the hreflang pair", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  for (const p of PAGES) {
    const entry = xml.match(new RegExp(`<url><loc>${ORIGIN}${p.path}</loc>[\\s\\S]*?</url>`))?.[0];
    assert.ok(entry, `${p.path} in sitemap`);
    assert.ok(entry.includes("<lastmod>2026-12-23</lastmod>"), `${p.path} lastmod`);
    for (const [lang, href] of [
      ["en-CA", "/ca/integrations/quickbooks"],
      ["fr-CA", "/fr/integrations/quickbooks"],
      ["x-default", "/ca/integrations/quickbooks"],
    ])
      assert.ok(
        entry.includes(`hreflang="${lang}" href="${ORIGIN}${href}"`),
        `${p.path} sitemap ${lang}`,
      );
  }
});

test("landing meta descriptions name the integrations, keep the price and stay <= 160", () => {
  const desc = (routeId: string) =>
    mod.head(routeId).meta.find((m) => m.name === "description")!.content;
  const ca = desc("/ca/");
  assert.equal(
    ca,
    "Snap receipts, track mileage and GST/HST, export CRA-ready T2125 reports, or send receipts to QuickBooks, Xero or FreshBooks. CAD 9.99/month, 7 days free.",
  );
  const fr = desc("/fr/");
  assert.match(fr, /QuickBooks, Xero ou FreshBooks\. 9,99 \$ CA\/mois, 7 jours gratuits\.$/);
  for (const d of [ca, fr]) assert.ok(d.length <= 160, `${d.length} <= 160`);
});

test("qbo page: hero photo is eager, sized, described and the schema's primary image", async () => {
  for (const p of PAGES) {
    const { html } = await mod.render(p.path, p.path);
    const imgs = [...html.matchAll(/<img[^>]*fetchPriority="high"[^>]*>/gi)].map((m) => m[0]);
    assert.equal(imgs.length, 1, p.path);
    const [img] = imgs;
    assert.match(img, /loading="eager"/);
    assert.match(img, / 800w, .* 1600w"/);
    assert.match(img, /sizes="/);
    assert.match(img, /width="1600" height="900"/);
    const alt = decode(img.match(/alt="([^"]*)"/)![1]);
    assert.ok(alt.startsWith(p.lang === "fr" ? "Menuisier " : "Joiner "), `${p.path} alt "${alt}"`);
    assert.doesNotMatch(alt, /QuickBooks|Xero|FreshBooks|ReceiptOne/i);
    const page = mod
      .head(p.path)
      .scripts.map((s) => JSON.parse(s.children))
      .find((n) => n["@type"] === "WebPage");
    const { url, ...image } = page.primaryImageOfPage;
    assert.deepEqual(image, { "@type": "ImageObject", width: 1600, height: 900 });
    assert.ok(url.startsWith(`${ORIGIN}/`));
  }
});
