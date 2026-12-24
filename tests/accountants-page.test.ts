import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build, type Plugin } from "esbuild";
// @ts-expect-error -- plain .mjs build script, no type declarations
import { PAGE_LASTMOD } from "../scripts/generate-sitemap.mjs";

/**
 * /ca/accountants and /fr/comptables: title, H1, meta, hreflang pair, schema
 * equal to the page, >= 700 words, links in and out, the share block, the
 * sticky CTA and the sitemap; and /us/faq's limited-mode correction.
 */

const DIR = resolve("node_modules/.cache/accountants-page-test");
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
      import { Route as En } from "@/routes/ca/accountants";
      import { Route as FrPage } from "@/routes/fr/comptables";
      import { Route as HubEn } from "@/routes/ca/integrations/index";
      import { Route as HubFr } from "@/routes/fr/integrations/index";
      import { Route as Ca } from "@/routes/ca/index";
      import { Route as Fr } from "@/routes/fr/index";
      import { Route as Us } from "@/routes/us/index";
      export { ACCOUNTANTS_COPY, SHARE_COPY, shareMailto } from "@/lib/accountants-page";
      export { faqItems, faqItemsUS } from "@/components/site/Faq";
      export { faqItemsFR } from "@/lib/faq.fr";

      const now = "2026-12-21T18:00:00Z";
      const ROUTES = {
        "/ca/integrations": [HubEn, () => ({ now })],
        "/fr/integrations": [HubFr, () => ({ now })],
        "/ca/accountants": [En, () => ({ now })],
        "/fr/comptables": [FrPage, () => ({ now })],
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

type Copy = {
  lead: string;
  sections: { h2: string; blocks: { text?: string; items?: string[] }[] }[];
  faq: { items: { q: string; a: string }[] };
};
type QA = { id?: string; q: string; a: string; link?: { to: string; label: string } };
const mod = (await import(pathToFileURL(OUT).href)) as {
  render: (routeId: string, path: string) => Promise<{ matched: boolean; html: string }>;
  head: (routeId: string) => {
    meta: Record<string, string>[];
    links: { rel: string; href: string; hrefLang?: string }[];
    scripts: { children: string }[];
  };
  ACCOUNTANTS_COPY: Record<"en" | "fr", Copy>;
  SHARE_COPY: Record<"en" | "fr", { url: string; body: string; subject: string }>;
  shareMailto: (lang: "en" | "fr") => string;
  faqItems: QA[];
  faqItemsFR: QA[];
  faqItemsUS: QA[];
};

const ORIGIN = "https://receipt-one.com";
const PAGES = [
  {
    lang: "en",
    home: "/ca",
    path: "/ca/accountants",
    h1: "Get your clients' receipts organized before tax season",
    links: ["/ca", "/ca#pricing", "/faq#faq-accountant-access", "/ca/integrations"],
    guide: "/articles/t2125-form-guide-canada",
    footer: "For accountants",
  },
  {
    lang: "fr",
    home: "/fr",
    path: "/fr/comptables",
    h1: "Des reçus clients en ordre avant la saison des impôts",
    links: ["/fr", "/fr#pricing", "/fr/faq#faq-accountant-access", "/fr/integrations"],
    guide: "/fr/articles/guide-formulaire-t2125",
    footer: "Pour les comptables",
  },
] as const;
const decode = (s: string) =>
  s
    .replace(/<!-- -->/g, "")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");

test("accountants: title <= 60, meta <= 155, one H1, canonical, hreflang pair", async () => {
  for (const p of PAGES) {
    const { matched, html } = await mod.render(p.path, p.path);
    assert.ok(matched, p.path);
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1]));
    assert.deepEqual(h1s, [p.h1]);
    const h = mod.head(p.path);
    const title = h.meta.find((m) => "title" in m)!.title;
    const desc = h.meta.find((m) => m.name === "description")!.content;
    assert.ok(title.length <= 60, `title ${title.length}`);
    assert.ok(desc.length <= 155, `description ${desc.length}`);
    assert.match(desc, /T2125/);
    assert.match(desc, p.lang === "fr" ? /gratuit en lecture seule/ : /free read-only/);
    assert.deepEqual(
      h.links.filter((l) => l.rel === "canonical").map((l) => l.href),
      [ORIGIN + p.path],
    );
    assert.deepEqual(
      h.links.flatMap((l) => (l.rel === "alternate" ? [`${l.hrefLang} ${l.href}`] : [])).sort(),
      [
        `en-CA ${ORIGIN}/ca/accountants`,
        `fr-CA ${ORIGIN}/fr/comptables`,
        `x-default ${ORIGIN}/ca/accountants`,
      ],
    );
  }
});

test("accountants: schema matches the page", async () => {
  for (const p of PAGES) {
    const nodes = mod.head(p.path).scripts.map((s) => JSON.parse(s.children));
    assert.deepEqual(nodes.map((n) => n["@type"]).sort(), ["BreadcrumbList", "FAQPage", "WebPage"]);
    const node = (type: string) => nodes.find((n) => n["@type"] === type);
    assert.deepEqual(node("WebPage").about, { "@id": `${ORIGIN}${p.home}#software` });
    assert.deepEqual(
      node("BreadcrumbList").itemListElement.map((c: { item: string }) => c.item),
      [ORIGIN + p.home, ORIGIN + p.path],
    );
    const html = decode((await mod.render(p.path, p.path)).html);
    const faq = node("FAQPage").mainEntity as { name: string; acceptedAnswer: { text: string } }[];
    assert.ok(faq.length >= 4 && faq.length <= 6);
    for (const q of faq) {
      assert.ok(html.includes(q.name), q.name);
      assert.ok(html.includes(q.acceptedAnswer.text), q.acceptedAnswer.text);
    }
  }
});

test("accountants: hero photo is eager, sized, described and the schema's primary image", async () => {
  for (const p of PAGES) {
    const { html } = await mod.render(p.path, p.path);
    const imgs = [...html.matchAll(/<img[^>]*fetchPriority="high"[^>]*>/gi)].map((m) => m[0]);
    assert.equal(imgs.length, 1, p.path);
    const [img] = imgs;
    assert.match(img, /loading="eager"/);
    assert.match(img, /rounded-card/);
    assert.doesNotMatch(img, /shadow/);
    assert.match(img, / 800w, .* 1600w"/);
    assert.match(img, /sizes="/);
    assert.match(img, /width="1600" height="900"/);
    assert.match(decode(img), p.lang === "fr" ? /alt="Comptable / : /alt="Accountant /);
    const page = mod
      .head(p.path)
      .scripts.map((s) => JSON.parse(s.children))
      .find((n) => n["@type"] === "WebPage");
    const { url, ...image } = page.primaryImageOfPage;
    assert.deepEqual(image, { "@type": "ImageObject", width: 1600, height: 900 });
    assert.ok(url.startsWith(`${ORIGIN}/`));
  }
});

test("accountants: >= 700 words, and the wording rules", () => {
  for (const p of PAGES) {
    const c = mod.ACCOUNTANTS_COPY[p.lang];
    const text = [
      c.lead,
      ...c.sections.flatMap((s) => [
        s.h2,
        ...s.blocks.flatMap((b) => [b.text ?? "", ...(b.items ?? [])]),
      ]),
      ...c.faq.items.flatMap((i) => [i.q, i.a]),
    ].join(" ");
    assert.ok(text.split(/\s+/).length >= 700, p.path);
    assert.doesNotMatch(
      text + mod.SHARE_COPY[p.lang].body,
      /—|two-way|real-time|bidirectionnel|temps réel|unlimited|illimité|partner|partenaire/i,
    );
  }
});

test("accountants: links out, share block, both CTAs and the sticky bar", async () => {
  for (const p of PAGES) {
    const { html } = await mod.render(p.path, p.path);
    for (const href of [...p.links, p.guide]) assert.ok(html.includes(`href="${href}"`), href);
    const mail = new URL(mod.shareMailto(p.lang));
    assert.equal(mail.protocol, "mailto:");
    assert.equal(mail.pathname, "", "no recipient");
    assert.equal(
      mail.searchParams.get("body")!.replace(/\r\n/g, "\n"),
      mod.SHARE_COPY[p.lang].body,
    );
    assert.ok(mail.href.length < 2000, `mailto ${mail.href.length}`);
    assert.ok(decode(html).includes(mod.shareMailto(p.lang)), "mailto button");
    assert.ok(html.includes(`>${ORIGIN}${p.home}</p>`), "the link to copy is shown");
    assert.ok(
      (html.match(/\/signup\?utm_source=landing&amp;utm_medium=accountants-page/g) ?? []).length >=
        2,
    );
    assert.equal(html.split("data-sticky-cta").length - 1, 1);
    for (const [, id] of html.matchAll(new RegExp(`href="${p.path}#([^"]+)"`, "g")))
      assert.ok(html.includes(`id="${id}"`), `#${id}`);
    // The phone bar repeats the hero's first action, not the trial.
    const bar = html.slice(html.indexOf("data-sticky-cta"));
    const heroLabel = /data-hero-cta[^>]*><a href="[^"]*#[^"]*"[^>]*>([^<]*)</.exec(html)?.[1];
    const barLink = /<a href="([^"]*)"[^>]*>([^<]*)</.exec(bar)!;
    assert.match(barLink[1], new RegExp(`^${p.path}#`));
    assert.equal(barLink[2], heroLabel);
  }
});

test("accountants: linked from the footer, the FAQ answer and the hub; never from /us", async () => {
  for (const p of PAGES) {
    for (const [id, path] of [
      [`${p.home}/`, p.home],
      [`${p.home}/integrations`, `${p.home}/integrations`],
    ]) {
      const { html } = await mod.render(id, path);
      const footer = html.slice(html.indexOf("<footer"));
      assert.match(footer, new RegExp(`href="${p.path}"[^>]*>${p.footer}<`), path);
      assert.ok(html.slice(0, html.indexOf("<footer")).includes(`href="${p.path}"`), path);
    }
    const list = p.lang === "fr" ? mod.faqItemsFR : mod.faqItems;
    assert.equal(list.find((i) => i.id === "faq-accountant-access")?.link?.to, p.path);
  }
  const { html: us } = await mod.render("/us/", "/us");
  assert.ok(!/accountants"|comptables/.test(us));
  assert.ok(!mod.faqItemsUS.some((i) => i.link?.to === "/ca/accountants"));
});

test("accountants: in the sitemap with alternates; /us/faq lastmod follows its correction", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  const entry = (path: string) =>
    xml.match(new RegExp(`<url><loc>${ORIGIN}${path}</loc>[\\s\\S]*?</url>`))?.[0] ?? "";
  for (const p of PAGES) {
    assert.ok(entry(p.path).includes("<lastmod>2026-12-22</lastmod>"), p.path);
    assert.ok(entry(p.path).includes(`hreflang="en-CA" href="${ORIGIN}/ca/accountants"`));
    assert.ok(entry(p.path).includes(`hreflang="fr-CA" href="${ORIGIN}/fr/comptables"`));
  }
  // Read from the script: /us/faq leaves the sitemap while the US site is on hold.
  assert.ok(PAGE_LASTMOD["/us/faq"] >= "2026-12-21");
});
