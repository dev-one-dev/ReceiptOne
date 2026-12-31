import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

// @ts-expect-error -- plain .mjs build script, no type declarations
import { loadTs } from "../scripts/lib/load-ts.mjs";

/**
 * /fr/privacy and /fr/terms: the French translations of the legal pages.
 * Renders all four legal routes server-side through TanStack Router (the same
 * route modules the site ships) and checks structure, the precedence note,
 * hreflang pairing and every French link to the two documents.
 */

const FR_NOTE =
  "En cas de divergence entre la version française et la version anglaise, la version française prévaut pour les résidents du Québec.";

/* ------------------------------ SSR harness ------------------------------- */

type Rendered = { status: string; notFound: boolean; html: string };
type Head = { meta: Record<string, string>[]; scripts: { children: string }[] };

const OUT = resolve("node_modules/.cache/legal-fr-test/render.mjs");
mkdirSync(resolve("node_modules/.cache/legal-fr-test"), { recursive: true });
await build({
  stdin: {
    contents: `
      import { renderToString } from "react-dom/server";
      import { createElement } from "react";
      import {
        RouterProvider, createMemoryHistory, createRootRoute, createRouter,
      } from "@tanstack/react-router";
      import { Route as Privacy } from "@/routes/privacy";
      import { Route as Terms } from "@/routes/terms";
      import { Route as FrPrivacy } from "@/routes/fr/privacy";
      import { Route as FrTerms } from "@/routes/fr/terms";

      const ROUTES = { "/privacy": Privacy, "/terms": Terms, "/fr/privacy": FrPrivacy, "/fr/terms": FrTerms };

      export async function render(path) {
        const root = createRootRoute();
        const children = Object.entries(ROUTES).map(([p, r]) =>
          r.update({ id: p, path: p, getParentRoute: () => root }));
        const router = createRouter({
          routeTree: root.addChildren(children),
          history: createMemoryHistory({ initialEntries: [path] }),
        });
        await router.load();
        const match = router.state.matches.at(-1);
        const html = renderToString(createElement(RouterProvider, { router }));
        return {
          status: router.state.status,
          notFound: !match || match.routeId !== path || match.status === "notFound",
          html,
        };
      }
      export const head = (path) => ROUTES[path].options.head({});
    `,
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  alias: { "@": resolve("src") },
  bundle: true,
  packages: "external",
  jsx: "automatic",
  loader: { ".svg": "dataurl", ".png": "dataurl" },
  format: "esm",
  platform: "node",
  outfile: OUT,
  logLevel: "silent",
});
const { render, head } = (await import(pathToFileURL(OUT).href)) as {
  render: (path: string) => Promise<Rendered>;
  head: (path: string) => Head;
};

const pages = {
  "/privacy": await render("/privacy"),
  "/fr/privacy": await render("/fr/privacy"),
  "/terms": await render("/terms"),
  "/fr/terms": await render("/fr/terms"),
};

/** Top-level section anchors in render order: "section-1", "section-2", ... */
const topLevelSections = (html: string) =>
  [...html.matchAll(/id="(section-\d+)"/g)].map((m) => m[1]);
const subsections = (html: string) =>
  [...html.matchAll(/id="(section-\d+-\d+)"/g)].map((m) => m[1]);
const partIds = (html: string) => [...html.matchAll(/id="(part-[a-z])"/g)].map((m) => m[1]);
const hrefs = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
const text = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&#x27;|&#39;/g, "'");
/** Every <a> of a page: where it leads, its language, its classes and its text. */
const anchors = (html: string) =>
  [...html.matchAll(/<a\b([^>]*)>(.*?)<\/a>/gs)].map((m) => ({
    href: /\bhref="([^"]*)"/.exec(m[1])?.[1] ?? "",
    hrefLang: /\bhreflang="([^"]*)"/i.exec(m[1])?.[1],
    classes: (/\bclass="([^"]*)"/.exec(m[1])?.[1] ?? "").split(/\s+/),
    current: /\baria-current="page"/.test(m[1]),
    text: text(m[2]).trim(),
  }));

/* --------------------------------- Render --------------------------------- */

for (const [path, page] of Object.entries(pages)) {
  test(`legal-fr: ${path} renders (router success, matched, not 404)`, () => {
    assert.equal(page.status, "idle");
    assert.equal(page.notFound, false, `${path} should match its own route`);
    assert.ok(page.html.includes("<h1"), `${path} renders an h1`);
  });
}

test("legal-fr: /fr/privacy has the same sections and subsections as /privacy", () => {
  const en = topLevelSections(pages["/privacy"].html);
  const fr = topLevelSections(pages["/fr/privacy"].html);
  assert.equal(en.length, 13);
  assert.deepEqual(fr, en);
  const enSubs = subsections(pages["/privacy"].html);
  assert.equal(enSubs.length, 17, "every subsection is in the first render");
  assert.deepEqual(subsections(pages["/fr/privacy"].html), enSubs);
});

/**
 * The page a reader, a crawler or a store reviewer gets before any script runs:
 * every section is open, so the whole text and the subsection anchors
 * (#section-2-6 background location, #section-8-5 account deletion) are there.
 */
test("legal: the first render has every section open, with its text and deep-link anchors", () => {
  for (const [path, page] of Object.entries(pages)) {
    assert.ok(!page.html.includes('aria-expanded="false"'), `${path} has a collapsed section`);
    const sections = topLevelSections(page.html);
    assert.ok(sections.length > 0);
    for (const id of sections)
      assert.ok(page.html.includes(`id="${id}-panel"`), `${path}: ${id} is rendered with its text`);
  }
  for (const p of ["/privacy", "/fr/privacy"] as const) {
    const { html } = pages[p];
    for (const id of ["section-2-6", "section-8-5"])
      assert.ok(html.includes(`id="${id}"`), `${p} has the anchor #${id}`);
    for (const name of ["Gemini", "Firebase Cloud Messaging", "Mailgun"])
      assert.ok(text(html).includes(name), `${p} names ${name} in its text`);
  }
});

/**
 * A link to an anchor must land on it. The site scrolls smoothly, and on pages
 * this long the web fonts arrive mid-scroll and move the target (measured:
 * /privacy#section-8-5 ended more than a screen away). So on the legal pages
 * the jump is instant, and the anchors clear the two-row phone bar.
 */
test("legal: a link to an anchor lands at once, clear of the top bar", () => {
  const css = readFileSync("src/styles.css", "utf8");
  assert.match(css, /html:has\(\[data-legal-document\]\)\s*\{\s*scroll-behavior:\s*auto;/);
  for (const [path, page] of Object.entries(pages)) {
    assert.match(
      page.html,
      /<main[^>]*\bdata-legal-document\b/,
      `${path} is marked as a legal page`,
    );
    const anchored = [
      ...page.html.matchAll(/<(?:section|div)\b[^>]*\bid="(?:section-[^"]+|part-[a-z])"[^>]*>/g),
    ]
      .map((m) => m[0])
      .filter((tag) => !/id="[^"]*-panel"/.test(tag));
    assert.ok(anchored.length > 0);
    for (const tag of anchored)
      assert.match(
        tag,
        /class="[^"]*\bscroll-mt-32 sm:scroll-mt-24\b/,
        `${path}: ${tag.slice(0, 60)}`,
      );
  }
});

/**
 * Section 5, table of service providers: what the two components bundled in the
 * mobile app send on their own. RevenueCat: the request headers of purchases-ios
 * (X-Apple-Device-Identifier, X-Platform-Device, X-Platform-Version,
 * X-Client-Version, X-Preferred-Locales) and of purchases-android (the same
 * plus X-Platform-Brand, without the Apple identifier). On both systems the
 * app starts the component with no user, so until sign-in the component's user
 * is a random id it makes itself ($RCAnonymousID: in IdentityManager): the
 * installation identifier is therefore not stated for iPhone and iPad alone.
 * Google Maps: what the iOS SDK's privacy manifest declares, not observed
 * traffic, hence "may collect".
 */
test("privacy: the RevenueCat and Google Maps rows name what their app components send", () => {
  const en = text(pages["/privacy"].html);
  const fr = text(pages["/fr/privacy"].html);
  assert.ok(
    en.includes(
      "The RevenueCat component in the mobile app also sends the device brand and model, the version of the operating system and of the app, the device's language settings, and an identifier of the app's installation on the device (on an iPhone or iPad, also identifierForVendor).",
    ),
  );
  assert.ok(
    fr.includes(
      "Le composant RevenueCat de l’application mobile envoie aussi la marque et le modèle de l’appareil, la version du système d’exploitation et celle de l’application, les paramètres de langue de l’appareil, et un identifiant de l’installation de l’application sur l’appareil (sur un iPhone ou un iPad, aussi identifierForVendor).",
    ),
  );
  assert.ok(
    en.includes(
      "The Google Maps component in the mobile app may also collect diagnostics, performance and usage data of the map, and a device identifier.",
    ),
  );
  assert.ok(
    fr.includes(
      "Le composant Google Maps de l’application mobile peut aussi recueillir des diagnostics, des données de rendement et d’utilisation de la carte, et un identifiant de l’appareil.",
    ),
  );
  // The statement about crash reporting stays as it was.
  assert.ok(en.includes("we do not use a separate crash reporting SDK or advertising SDKs"));
});

test("legal: the page title of /terms and /fr/terms matches the heading (Terms of Use)", () => {
  const en = head("/terms");
  const fr = head("/fr/terms");
  assert.equal(en.meta.find((m) => "title" in m)?.title, "Terms of Use | ReceiptOne");
  assert.equal(fr.meta.find((m) => "title" in m)?.title, "Conditions d’utilisation | ReceiptOne");
  assert.ok(!JSON.stringify(en).includes("Terms of Service"), "/terms head has no other name");
  assert.match(text(pages["/terms"].html), /ReceiptOne — Terms of Use/);
  assert.match(text(pages["/fr/terms"].html), /ReceiptOne — Conditions d’utilisation/);
});

test("legal-fr: /fr/terms has the same parts and sections as /terms", () => {
  const en = topLevelSections(pages["/terms"].html);
  const fr = topLevelSections(pages["/fr/terms"].html);
  assert.equal(en.length, 34);
  assert.deepEqual(fr, en);
  assert.deepEqual(partIds(pages["/fr/terms"].html), partIds(pages["/terms"].html));
});

test("legal-fr: the precedence note is on both French pages and neither English page", () => {
  for (const p of ["/fr/privacy", "/fr/terms"] as const)
    assert.ok(text(pages[p].html).includes(FR_NOTE), `${p} shows the precedence note`);
  for (const p of ["/privacy", "/terms"] as const)
    assert.ok(!text(pages[p].html).includes("version française prévaut"), `${p} has no note`);
});

test("legal-fr: French pages keep the English 'Last updated' dates", () => {
  assert.match(text(pages["/privacy"].html), /Last updated: December 31, 2026/);
  assert.match(text(pages["/fr/privacy"].html), /Dernière mise à jour : 31 décembre 2026/);
  assert.match(text(pages["/terms"].html), /Last updated: October 18, 2026/);
  assert.match(text(pages["/fr/terms"].html), /Dernière mise à jour : 18 octobre 2026/);
});

test("legal-fr: both privacy pages name the services a user can connect", () => {
  const CONNECTED = [
    "Plaid",
    "QuickBooks",
    "Xero",
    "FreshBooks",
    "SnapTrade",
    "Google Drive",
    "Dropbox",
  ];
  for (const p of ["/privacy", "/fr/privacy"] as const) {
    // The summary and the tables of Section 5 name them.
    const t = text(pages[p].html);
    for (const name of CONNECTED) assert.ok(t.includes(name), `${p} summary names ${name}`);
  }
  // One table row per service, read from the source.
  const en = readFileSync("src/routes/privacy.tsx", "utf8");
  const fr = readFileSync("src/routes/fr/privacy.tsx", "utf8");
  const tableRow = (src: string, name: string) =>
    new RegExp(`\\[\\s*"${name}[^"]* — [^"]*",`).test(src);
  for (const name of CONNECTED) {
    assert.ok(tableRow(en, name), `/privacy has a table row for ${name}`);
    assert.ok(tableRow(fr, name), `/fr/privacy has a table row for ${name}`);
  }
  const count = (src: string, needle: string) => src.split(needle).length - 1;
  assert.equal(count(fr, "<DataTable"), count(en, "<DataTable"), "same number of tables");
  assert.equal(count(fr, "<h3 "), count(en, "<h3 "), "same number of sub-headings");
});

test("legal-fr: French pages keep the operator name and address verbatim", () => {
  for (const p of ["/fr/privacy", "/fr/terms"] as const) {
    const t = text(pages[p].html);
    assert.ok(t.includes("Flutter Horizon"), `${p} names Flutter Horizon`);
  }
  for (const p of ["/fr/privacy", "/fr/terms"] as const)
    assert.ok(
      text(pages[p].html).includes("6555 Bonsor Ave, Burnaby, BC V5H 3E9, Canada"),
      `${p} gives the address`,
    );
});

/* ---------------------------------- Links --------------------------------- */

const loadTsSync = (await loadTs(`
  import { canadianPageOf, hreflangAlternates } from "@/lib/locales";
  export const alternates = (p) => hreflangAlternates(p);
  export const cluster = (p) => canadianPageOf(p);
`)) as {
  alternates: (p: string) => { hrefLang: string; path: string }[];
  cluster: (p: string) => string | null;
};

const routeTree = readFileSync("src/routeTree.gen.ts", "utf8");
const hasRoute = (path: string) => routeTree.includes(`'${path}': typeof`);

test("legal-fr: both routes are in the generated route tree", () => {
  assert.ok(hasRoute("/fr/privacy"));
  assert.ok(hasRoute("/fr/terms"));
});

test("legal-fr: every internal link on the French legal pages resolves to a French route", () => {
  for (const p of ["/fr/privacy", "/fr/terms"] as const) {
    // The one link to English is the language switch, marked as such.
    const internal = anchors(pages[p].html).filter(
      (a) => a.href.startsWith("/") && a.hrefLang !== "en-CA",
    );
    assert.ok(internal.length > 0);
    for (const { href } of internal) {
      const path = href.split(/[?#]/)[0];
      assert.ok(hasRoute(path), `${p} links to ${href}, which is not a route`);
      assert.ok(path === "/fr" || path.startsWith("/fr/"), `${p} links to English page ${href}`);
    }
  }
});

/**
 * App users open these pages on a phone, in the app's language or not. The top
 * bar links each document to its twin in the other language and back to the
 * site, and neither link is hidden below a breakpoint.
 */
test("legal: the top bar switches between English and French and leads back to the site, on phones too", () => {
  const PAIRS = [
    ["/privacy", "/fr/privacy"],
    ["/terms", "/fr/terms"],
  ] as const;
  const shownOnPhones = (classes: string[]) =>
    !classes.includes("hidden") && !classes.some((c) => c.startsWith("max-sm:hidden"));
  for (const [en, fr] of PAIRS) {
    for (const page of [en, fr]) {
      const all = anchors(pages[page].html);
      const toEnglish = all.filter((a) => a.hrefLang === "en-CA");
      const toFrench = all.filter((a) => a.hrefLang === "fr-CA");
      assert.deepEqual(
        toEnglish.map((a) => `${a.text} ${a.href}`),
        [`EN ${en}`],
        page,
      );
      assert.deepEqual(
        toFrench.map((a) => `${a.text} ${a.href}`),
        [`FR ${fr}`],
        page,
      );
      for (const a of [...toEnglish, ...toFrench])
        assert.ok(shownOnPhones(a.classes), `${page}: the ${a.text} link is hidden on phones`);

      const home = page === en ? "/ca" : "/fr";
      const label = page === en ? "Back to site" : "Retour au site";
      const back = all.filter((a) => a.text === label);
      assert.equal(back.length, 1, `${page} has one "${label}" link`);
      assert.equal(back[0].href, home);
      assert.ok(shownOnPhones(back[0].classes), `${page}: "${label}" is hidden on phones`);

      // Only the language being read is "the current page", not the way home.
      assert.deepEqual(
        all.filter((a) => a.current).map((a) => a.href),
        [page],
        `${page}: links marked as the current page`,
      );
    }
  }
});

test("legal-fr: /fr/terms links to /fr/privacy (not the English policy)", () => {
  const links = hrefs(pages["/fr/terms"].html);
  const src = readFileSync("src/routes/fr/terms.tsx", "utf8");
  assert.ok(src.includes('to="/fr/privacy"'));
  assert.ok(!src.includes('to="/privacy"'));
  assert.ok(links.includes("/fr/privacy"), "Section 25 links to the French policy");
  assert.ok(!links.includes("/privacy"));
});

test("legal-fr: hreflang pairs /privacy<->/fr/privacy and /terms<->/fr/terms, canonical to self", () => {
  const { alternates, cluster } = loadTsSync;
  for (const [en, fr] of [
    ["/privacy", "/fr/privacy"],
    ["/terms", "/fr/terms"],
  ]) {
    assert.equal(cluster(fr), en);
    const alt = alternates(en);
    assert.deepEqual(
      alt.map((a: { hrefLang: string; path: string }) => `${a.hrefLang} ${a.path}`),
      [`en-CA ${en}`, `fr-CA ${fr}`, `x-default ${en}`],
    );
  }
  for (const f of ["src/routes/fr/privacy.tsx", "src/routes/fr/terms.tsx"]) {
    const src = readFileSync(f, "utf8");
    const self = f.includes("privacy") ? "/fr/privacy" : "/fr/terms";
    assert.ok(src.includes(`path: "${self}"`), `${f} canonical is ${self}`);
  }
  for (const [f, en] of [
    ["src/routes/privacy.tsx", "/privacy"],
    ["src/routes/terms.tsx", "/terms"],
  ]) {
    const src = readFileSync(f, "utf8");
    assert.ok(src.includes(`hreflang: regionHreflang("${en}")`), `${f} emits hreflang`);
  }
});

test("legal-fr: French footer, cookie banner and FAQ link to the French legal pages", async () => {
  const footer = readFileSync("src/components/site/Footer.tsx", "utf8");
  const frLegal = footer.slice(
    footer.indexOf("const LEGAL_LINKS"),
    footer.indexOf("const FOOTER_COPY"),
  );
  assert.match(
    frLegal,
    /fr: \[\s*\{ label: "Conditions d'utilisation", href: ROUTES\.frTerms \},\s*\{ label: "Politique de confidentialité", href: ROUTES\.frPrivacy \},/,
  );

  const { routes } = (await loadTs(`
    import { INTERNAL_ROUTES } from "@/lib/routes";
    export const routes = INTERNAL_ROUTES;
  `)) as { routes: Record<string, string> };
  assert.equal(routes.frTerms, "/fr/terms");
  assert.equal(routes.frPrivacy, "/fr/privacy");
  for (const p of Object.values(routes)) assert.ok(hasRoute(p), `ROUTES entry ${p} is a route`);

  const cookie = readFileSync("src/components/site/CookieConsent.tsx", "utf8");
  assert.ok(cookie.includes('to={lang === "fr" ? "/fr/privacy" : "/privacy"}'));
  assert.ok(!cookie.includes("(en anglais)"));

  const { faqLinks } = (await loadTs(`
    import { faqItemsFR } from "@/lib/faq.fr";
    export const faqLinks = faqItemsFR.flatMap((q) => (q.link ? [q.link] : []));
  `)) as { faqLinks: { to: string; label: string; en?: boolean }[] };
  const policy = faqLinks.filter((l) => /confidentialit/i.test(l.label));
  assert.ok(policy.length > 0);
  for (const l of policy) {
    assert.equal(l.to.split("#")[0], "/fr/privacy");
    assert.ok(
      !l.en && !l.label.includes("(en anglais)"),
      `FAQ link "${l.label}" still marked English`,
    );
  }
  // No French surface still points at the English legal pages.
  for (const l of faqLinks)
    assert.ok(l.to !== "/privacy" && l.to !== "/terms", `FAQ links ${l.to}`);
});
