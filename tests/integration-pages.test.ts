import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build, type Plugin } from "esbuild";

/**
 * The integrations hub (/ca/integrations, /fr/integrations) and the Xero and
 * FreshBooks pages (EN/FR): routes render with the agreed title, one H1 and a
 * meta description <= 155; EN/FR hreflang pairs with x-default; WebPage (about
 * the SoftwareApplication by @id), BreadcrumbList Home > Integrations > App and
 * FAQPage matching the page; links between hub, siblings, home, pricing and
 * FAQ; sitemap entries; the landing section and footer link here; /us does not.
 */

const DIR = resolve("node_modules/.cache/integration-pages-test");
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
      import { Route as HubEn } from "@/routes/ca/integrations/index";
      import { Route as HubFr } from "@/routes/fr/integrations/index";
      import { Route as XeroEn } from "@/routes/ca/integrations/xero";
      import { Route as XeroFr } from "@/routes/fr/integrations/xero";
      import { Route as FbEn } from "@/routes/ca/integrations/freshbooks";
      import { Route as FbFr } from "@/routes/fr/integrations/freshbooks";
      import { Route as Ca } from "@/routes/ca/index";
      import { Route as Fr } from "@/routes/fr/index";
      import { Route as Us } from "@/routes/us/index";
      export { XERO_COPY } from "@/lib/xero-page";
      export { FRESHBOOKS_COPY } from "@/lib/freshbooks-page";
      export { HUB_COPY } from "@/lib/integrations-hub";

      const now = "2026-12-21T18:00:00Z";
      const ROUTES = {
        "/ca/integrations": [HubEn, () => ({ now })],
        "/fr/integrations": [HubFr, () => ({ now })],
        "/ca/integrations/xero": [XeroEn, () => ({ now })],
        "/fr/integrations/xero": [XeroFr, () => ({ now })],
        "/ca/integrations/freshbooks": [FbEn, () => ({ now })],
        "/fr/integrations/freshbooks": [FbFr, () => ({ now })],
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
type Faq = { faq: { items: { q: string; a: string }[] } };
type AppCopy = Faq & {
  lead: string;
  sections: { blocks: { text?: string; items?: string[] }[] }[];
};
const mod = (await import(pathToFileURL(OUT).href)) as {
  render: (routeId: string, path: string) => Promise<{ matched: boolean; html: string }>;
  head: (routeId: string) => Head;
  XERO_COPY: Record<"en" | "fr", AppCopy>;
  FRESHBOOKS_COPY: Record<"en" | "fr", AppCopy>;
  HUB_COPY: Record<"en" | "fr", Faq>;
};

const ORIGIN = "https://receipt-one.com";
type Page = {
  lang: "en" | "fr";
  path: string;
  title: string;
  h1: string;
  app?: "xero" | "freshbooks";
};
const PAGES: Page[] = [
  {
    lang: "en",
    path: "/ca/integrations",
    title: "Integrations: QuickBooks, Xero, FreshBooks | ReceiptOne",
    h1: "Connect ReceiptOne to your accounting software",
  },
  {
    lang: "fr",
    path: "/fr/integrations",
    title: "Intégrations QuickBooks, Xero et FreshBooks | ReceiptOne",
    h1: "Reliez ReceiptOne à votre logiciel comptable",
  },
  {
    lang: "en",
    path: "/ca/integrations/xero",
    title: "Send Receipts to Xero, Canada | ReceiptOne",
    h1: "Receipts into Xero, with the file attached",
    app: "xero",
  },
  {
    lang: "fr",
    path: "/fr/integrations/xero",
    title: "Application de reçus pour Xero | ReceiptOne",
    h1: "Vos reçus dans Xero, fichier joint",
    app: "xero",
  },
  {
    lang: "en",
    path: "/ca/integrations/freshbooks",
    title: "Receipt Scanner for FreshBooks, Canada | ReceiptOne",
    h1: "Receipts into FreshBooks as expenses",
    app: "freshbooks",
  },
  {
    lang: "fr",
    path: "/fr/integrations/freshbooks",
    title: "Application de reçus pour FreshBooks | ReceiptOne",
    h1: "Vos reçus dans FreshBooks, en dépenses",
    app: "freshbooks",
  },
];
const home = (p: Page) => (p.lang === "fr" ? "/fr" : "/ca");
const twin = (path: string) => path.replace(/^\/(ca|fr)\//, "/ca/");
const copyOf = (p: Page): Faq =>
  p.app === "xero"
    ? mod.XERO_COPY[p.lang]
    : p.app === "freshbooks"
      ? mod.FRESHBOOKS_COPY[p.lang]
      : mod.HUB_COPY[p.lang];
const decode = (s: string) =>
  s
    .replace(/<!-- -->/g, "")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

test("integration pages: render with title, one H1, meta <= 155 and canonical", async () => {
  for (const p of PAGES) {
    const { matched, html } = await mod.render(p.path, p.path);
    assert.ok(matched, `${p.path} renders`);
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1]));
    assert.deepEqual(h1s, [p.h1], `${p.path} one H1`);
    const h = mod.head(p.path);
    assert.equal(h.meta.find((m) => "title" in m)?.title, p.title);
    const desc = h.meta.find((m) => m.name === "description")!.content;
    assert.ok(desc.length <= 155, `${p.path} description ${desc.length}`);
    assert.match(desc, p.lang === "fr" ? /7 jours gratuits\.$/ : /7 days free\.$/);
    assert.deepEqual(
      h.links.filter((l) => l.rel === "canonical").map((l) => l.href),
      [ORIGIN + p.path],
    );
  }
});

test("integration pages: EN/FR hreflang pair with x-default", () => {
  for (const p of PAGES) {
    const en = twin(p.path);
    const fr = en.replace(/^\/ca/, "/fr");
    const alt = mod
      .head(p.path)
      .links.filter((l) => l.rel === "alternate")
      .map(({ hrefLang, href }) => `${hrefLang} ${href}`)
      .sort();
    assert.deepEqual(
      alt,
      [`en-CA ${ORIGIN}${en}`, `fr-CA ${ORIGIN}${fr}`, `x-default ${ORIGIN}${en}`],
      `${p.path} hreflang`,
    );
  }
});

test("integration pages: WebPage, BreadcrumbList and FAQPage JSON-LD", async () => {
  for (const p of PAGES) {
    const nodes = mod.head(p.path).scripts.map((s) => JSON.parse(s.children));
    assert.deepEqual(nodes.map((n) => n["@type"]).sort(), ["BreadcrumbList", "FAQPage", "WebPage"]);
    const page = nodes.find((n) => n["@type"] === "WebPage");
    assert.deepEqual(page.about, { "@id": `${ORIGIN}${home(p)}#software` });
    assert.equal(page.inLanguage, p.lang === "fr" ? "fr-CA" : "en-CA");
    const crumbs = nodes
      .find((n) => n["@type"] === "BreadcrumbList")
      .itemListElement.map((c: { item: string }) => c.item);
    const hub = `${ORIGIN}${home(p)}/integrations`;
    assert.deepEqual(
      crumbs,
      p.app ? [ORIGIN + home(p), hub, ORIGIN + p.path] : [ORIGIN + home(p), hub],
      `${p.path} breadcrumb`,
    );
    const faq = nodes.find((n) => n["@type"] === "FAQPage").mainEntity;
    const items = copyOf(p).faq.items;
    assert.ok(faq.length >= 3 && faq.length <= 5, `${p.path} 3-5 questions`);
    assert.deepEqual(
      faq.map((q: { name: string; acceptedAnswer: { text: string } }) => [
        q.name,
        q.acceptedAnswer.text,
      ]),
      items.map((i) => [i.q, i.a]),
    );
    const { html } = await mod.render(p.path, p.path);
    for (const i of items) assert.ok(decode(html).includes(i.q), `${p.path} shows "${i.q}"`);
  }
});

test("integration pages: Xero and FreshBooks copy length and wording", () => {
  for (const p of PAGES.filter((x) => x.app)) {
    const c = (p.app === "xero" ? mod.XERO_COPY : mod.FRESHBOOKS_COPY)[p.lang];
    const text = [
      c.lead,
      ...c.sections.flatMap((s) => s.blocks.flatMap((b) => [b.text ?? "", ...(b.items ?? [])])),
      ...c.faq.items.flatMap((i) => [i.q, i.a]),
    ].join(" ");
    const words = text.split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 600, `${p.path} has ${words} words`);
    assert.ok(
      !/—|two-way|real-time|bidirectionnel|temps réel|Plaid|Wealthsimple|learn more|en savoir plus/i.test(
        text,
      ),
      `${p.path} wording`,
    );
    assert.match(text, p.lang === "fr" ? /environ une fois l'heure/ : /about once an hour/);
  }
  const hub = JSON.stringify([mod.HUB_COPY.en, mod.HUB_COPY.fr]);
  assert.ok(!/—|Plaid|Wealthsimple|two-way|real-time/i.test(hub), "hub wording");
});

test("integration pages: links to hub, siblings, home, pricing and FAQ", async () => {
  for (const p of PAGES) {
    const { html } = await mod.render(p.path, p.path);
    const base = `${home(p)}/integrations`;
    const faq =
      p.lang === "fr" ? "/fr/faq#faq-accounting-software" : "/faq#faq-accounting-software";
    const want = [home(p), `${home(p)}#pricing`, faq, `${base}/quickbooks`];
    if (p.app) want.push(base, `${base}/${p.app === "xero" ? "freshbooks" : "xero"}`);
    else
      want.push(
        `${base}/xero`,
        `${base}/freshbooks`,
        `${p.lang === "fr" ? "/fr" : ""}/faq#faq-telegram`,
      );
    for (const href of want) assert.ok(html.includes(`href="${href}"`), `${p.path} links ${href}`);
    assert.ok(!/>\s*(learn more|en savoir plus|click here)\s*</i.test(html), `${p.path} anchors`);
  }
});

test("integration pages: the Telegram FAQ anchor exists on /faq and /fr/faq data, not /us", () => {
  const faq = readFileSync("src/components/site/Faq.tsx", "utf8");
  assert.equal(faq.match(/id: "faq-telegram"/g)?.length, 1, "CA list only");
  assert.ok(readFileSync("src/lib/faq.fr.ts", "utf8").includes('id: "faq-telegram"'));
});

test("integration pages: landing section and footer link to the hub and app pages; /us does not", async () => {
  for (const [routeId, path] of [
    ["/ca/", "/ca"],
    ["/fr/", "/fr"],
  ] as const) {
    const { html } = await mod.render(routeId, path);
    for (const slug of ["", "/xero", "/freshbooks"]) {
      const href = `${path}/integrations${slug}`;
      assert.ok(html.includes(`href="${href}"`), `${path} links ${href}`);
    }
    assert.ok(
      html.split(`href="${path}/integrations"`).length - 1 >= 3,
      `${path} nav + section + footer`,
    );
  }
  const { html: us } = await mod.render("/us/", "/us");
  assert.ok(!us.includes("/integrations"), "/us does not link to integration pages");
  const articles = readFileSync("src/lib/articles.ts", "utf8");
  for (const href of ["/ca/integrations/xero", "/ca/integrations/freshbooks"])
    assert.ok(articles.includes(`href: "${href}"`), `guide links ${href}`);
});

const count = (html: string, s: string) => html.split(s).length - 1;

test("nav: CA/FR header links the hub and full-path sections; every anchor exists", async () => {
  const LABEL = { "/ca": "Integrations", "/fr": "Intégrations" } as const;
  for (const [routeId, path, base] of [
    ["/ca/", "/ca", "/ca"],
    ["/fr/", "/fr", "/fr"],
    ...PAGES.map((p) => [p.path, p.path, home(p)] as const),
  ] as [string, string, "/ca" | "/fr"][]) {
    const { html } = await mod.render(routeId, path);
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    assert.match(
      header,
      new RegExp(`<a [^>]*href="${base}/integrations"[^>]*>${LABEL[base]}</a>`),
      `${path} nav link`,
    );
    for (const id of ["how-it-works", "benefits", "pricing", "faq"])
      assert.ok(header.includes(`href="${base}#${id}"`), `${path} nav #${id}`);
    assert.ok(!/href="#/.test(html), `${path} has no bare hash link`);
  }
  for (const [routeId, path] of [
    ["/ca/", "/ca"],
    ["/fr/", "/fr"],
  ] as const) {
    const { html } = await mod.render(routeId, path);
    for (const [, id] of html.matchAll(new RegExp(`href="${path}#([^"]+)"`, "g")))
      assert.equal(count(html, `id="${id}"`), 1, `${path}#${id} exists once`);
  }
});

test("sticky CTA: once on CA/FR landing and integration pages, below md only, never on /us", async () => {
  for (const [routeId, path, fr] of [
    ["/ca/", "/ca", false],
    ["/fr/", "/fr", true],
    ...PAGES.map((p) => [p.path, p.path, p.lang === "fr"] as const),
  ] as [string, string, boolean][]) {
    const { html } = await mod.render(routeId, path);
    assert.equal(count(html, "data-sticky-cta"), 1, `${path} one bar`);
    const at = html.indexOf('<div role="region"');
    const bar = html.slice(at, html.indexOf("</div>", at));
    assert.match(bar, /data-sticky-cta="hidden"/, "hidden in the server HTML");
    assert.match(bar, new RegExp(`aria-label="${fr ? "Essai gratuit" : "Free trial"}"`));
    for (const c of ["fixed", "md:hidden", "invisible"])
      assert.match(bar, new RegExp(`[" ]${c}[" ]`), `${path} ${c}`);
    assert.match(bar, /<a href="https:\/\/[^"]+\/signup[^"]*"/, "a real link");
    assert.ok(
      decode(bar).includes(fr ? "Commencer l'essai gratuit de 7 jours" : "Start 7-day free trial"),
    );
    assert.doesNotMatch(bar, /<h[1-6]/);
  }
  const { html: us } = await mod.render("/us/", "/us");
  assert.ok(!us.includes("sticky"), "/us has no bar");
});

test("integration pages: in the sitemap with their lastmod and alternates", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  for (const p of PAGES) {
    const entry = xml.match(new RegExp(`<url><loc>${ORIGIN}${p.path}</loc>[\\s\\S]*?</url>`))?.[0];
    assert.ok(entry, `${p.path} in sitemap`);
    const lastmod = p.app ? "2026-12-23" : "2026-12-21";
    assert.ok(entry.includes(`<lastmod>${lastmod}</lastmod>`), `${p.path} lastmod`);
    const en = twin(p.path);
    for (const [lang, href] of [
      ["en-CA", en],
      ["fr-CA", en.replace(/^\/ca/, "/fr")],
      ["x-default", en],
    ])
      assert.ok(entry.includes(`hreflang="${lang}" href="${ORIGIN}${href}"`), `${p.path} ${lang}`);
  }
});

test("integration pages: hero photo is eager, sized, described and the schema's primary image", async () => {
  const ALT = {
    xero: { en: "Woman in an apron ", fr: "Femme en tablier " },
    freshbooks: { en: "Smiling man ", fr: "Homme souriant " },
  };
  for (const p of PAGES.filter((x) => x.app)) {
    const { html } = await mod.render(p.path, p.path);
    const imgs = [...html.matchAll(/<img[^>]*fetchPriority="high"[^>]*>/gi)].map((m) => m[0]);
    assert.equal(imgs.length, 1, p.path);
    const [img] = imgs;
    assert.match(img, /loading="eager"/);
    assert.match(img, / 800w, .* 1600w"/);
    assert.match(img, /sizes="/);
    assert.match(img, /width="1600" height="900"/);
    const alt = decode(img.match(/alt="([^"]*)"/)![1]);
    assert.ok(alt.startsWith(ALT[p.app!][p.lang]), `${p.path} alt "${alt}"`);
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
