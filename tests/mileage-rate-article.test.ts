import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { loadArticleRenderer, pageText, type Rendered } from "./lib/render-articles.ts";

/**
 * The CRA per-kilometre (mileage) rate guide added on 2026-12-19 (CA only,
 * Mileage & Auto, src/lib/articles.mileage-rate.ts). Same standard as the
 * drivers and B.C. PST guides: Quick answer, How ReceiptOne helps box with
 * landing-site features only, 4-6 FAQ items matching the FAQPage JSON-LD,
 * internal links that resolve, canada.ca-only sources with the disclaimer, no
 * banned wording, its own image files and credit. Placement: /articles Part 04,
 * one link each from the mileage pillar and the drivers guide, sitemap entry
 * dated 2026-12-23.
 *
 * Updated 2026-12-23 with the 2027 rates announced on December 22, 2026; the
 * test named "2027 RATES" pins them, with the 2026 rates for 2026 kilometres.
 */

type Block =
  | { type: "p"; text: string; link?: { label: string; href: string } }
  | { type: "faq"; q: string; a: string }
  | { type: "sources"; links: { label: string; href: string }[]; checked: string }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] }
  | { type: string; text?: string; items?: string[] };
type ArticleLike = {
  slug: string;
  title: string;
  displayTitle?: string;
  excerpt: string;
  category: string;
  regions?: string[];
  publishedAt: string;
  updatedAt: string;
  image: { path: string; width: number; height: number; alt: string };
  tags: string[];
  body: Block[];
  quickAnswer?: string;
  receiptOneHelps?: { items: string[]; link: { label: string; href: string } };
};

const mod = await loadArticleRenderer<{
  ARTICLES: ArticleLike[];
  US_ARTICLES: ArticleLike[];
  articleFaq: (a: ArticleLike) => { q: string; a: string }[];
  articleWordCount: (a: ArticleLike) => number;
}>("mileage-rate-article-test");

const SLUG = "cra-mileage-rate-canada";
const PATH = `/articles/${SLUG}`;
const BY_SLUG = new Map(mod.ARTICLES.map((a) => [a.slug, a]));
const a = BY_SLUG.get(SLUG)!;
const page: Rendered = await mod.render("/articles/$slug", PATH, { slug: SLUG });

const articleHtml = (p: Rendered) => /<article[\s\S]*<\/article>/.exec(p.html)?.[0] ?? "";
const unescape = (s: string) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
const html = articleHtml(page);
const text = pageText(html);

function routeExists(path: string): boolean {
  const clean = path.split(/[?#]/)[0].replace(/\/$/, "") || "/";
  const art = /^\/articles\/([a-z0-9-]+)$/.exec(clean);
  if (art) return BY_SLUG.has(art[1]);
  const base = resolve("src/routes", `.${clean}`);
  return existsSync(`${base}.tsx`) || existsSync(resolve(base, "index.tsx"));
}

test("mileage rate guide: CA-only Mileage & Auto article dated 2026-12-19, year only in the SEO title", () => {
  assert.ok(a, "in ARTICLES");
  assert.equal(a.category, "Mileage & Auto");
  assert.equal(a.regions, undefined, "defaults to CA only");
  assert.equal(a.publishedAt, "2026-12-19");
  assert.equal(a.updatedAt, "2026-12-23");
  assert.ok(!mod.US_ARTICLES.some((u) => u.slug === SLUG), "not a US article");
  assert.ok(page.matched, "renders");
  assert.equal(a.title, "CRA Mileage Rate 2027: 77¢/km, Then 71¢ (Official)");
  assert.ok(a.title.length <= 60, `title ${a.title.length} chars`);
  assert.ok(a.excerpt.length >= 120 && a.excerpt.length <= 155, `excerpt ${a.excerpt.length}`);
});

test("mileage rate guide: primary keyword in title, H1, description, quick answer and alt; question H2s", () => {
  const KW = /CRA mileage rate 2027/i;
  assert.match(a.title, /^CRA Mileage Rate 2027/);
  assert.match(a.displayTitle ?? "", KW);
  const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(page.html)?.[1] ?? "";
  assert.match(unescape(pageText(h1)), KW);
  assert.equal(page.html.match(/<h1[\s>]/g)?.length, 1, "one H1");
  assert.match(a.excerpt, KW);
  assert.match(a.excerpt, /77¢/, "description carries the rate figure");
  const qa = a.quickAnswer ?? "";
  const words = qa.split(/\s+/).filter(Boolean).length;
  assert.ok(words >= 40 && words <= 60, `quick answer ${words} words`);
  assert.match(qa, /CRA mileage rate (for )?2027/i);
  for (const fig of ["77¢", "71¢", "81¢", "75¢"]) assert.ok(qa.includes(fig), fig);
  assert.match(a.image.alt, /CRA mileage rate/);
  const h2s = a.body.filter((b) => b.type === "h2").map((b) => b.text ?? "");
  assert.deepEqual(h2s, [
    "What Is the CRA Mileage Rate for 2027?",
    "Who Uses the CRA Per Km Rate?",
    "Can Self-Employed People Use the CRA Per Km Rate?",
    "What Can You Deduct Instead? A Worked Example",
    "What Logbook Does the CRA Expect?",
    "Frequently Asked Questions",
  ]);
  // The rates render as an HTML table: provinces vs territories, first 5,000 km vs after.
  const table = /<table[\s\S]*?<\/table>/.exec(html)?.[0] ?? "";
  for (const cell of [
    "Provinces, first 5,000 km",
    "Provinces, each additional km",
    "Territories, first 5,000 km",
    "Territories, each additional km",
    "77¢",
    "71¢",
    "81¢",
    "75¢",
  ])
    assert.ok(unescape(table).includes(cell), cell);
});

test("mileage rate guide: 2027 RATES (announced December 22, 2026), and 2026 rates for 2026 kilometres", () => {
  for (const re of [
    /For 2027, the rate is 77¢ per kilometre for the first 5,000 km and 71¢ for each additional kilometre in the provinces, and 81¢ and 75¢ in the territories/,
    /announced these rates on December 22, 2026, and they take effect on January 1, 2027/,
    /Kilometres driven in 2026 use the 2026 rates, 73¢ and 67¢ in the provinces, including in the return you file in spring 2027/,
    /36 cents per kilometre for 2027 \(33 cents for employees/,
    /\$40,000 before tax for vehicles acquired on or after January 1, 2027, from \$39,000 in 2026/,
    /5,000 × \$0\.73 \+ 5,000 × \$0\.67 = \$7,000/,
    /Updated December 23, 2026/,
  ])
    assert.match(text, re, String(re));
  assert.doesNotMatch(`${text} ${a.excerpt}`, /not (yet )?(been )?published|not yet out/i);
  const table = a.body.find((b) => b.type === "table") as Extract<Block, { type: "table" }>;
  assert.deepEqual(table.headers.slice(1), ["2027", "2026", "2025"]);
  assert.deepEqual(
    table.rows.map((r) => r.slice(1)),
    [
      ["77¢", "73¢", "72¢"],
      ["71¢", "67¢", "66¢"],
      ["81¢", "77¢", "76¢"],
      ["75¢", "71¢", "70¢"],
    ],
  );
  const sources = a.body.find((b) => b.type === "sources") as Extract<Block, { type: "sources" }>;
  for (const month of ["2026/12", "2026/01"])
    assert.ok(
      sources.links.some((l) => l.href.includes(`/department-finance/news/${month}/`)),
      `cites the ${month} Finance release`,
    );
  const art = (page.head.scripts ?? [])
    .map((x) => JSON.parse(x.children))
    .find((x) => x["@type"] === "Article");
  assert.equal(art.datePublished, "2026-12-19");
  assert.equal(art.dateModified, "2026-12-23");
});

test("mileage rate guide: 1,200-2,000 words", () => {
  const words = mod.articleWordCount(a);
  assert.ok(words >= 1200 && words <= 2000, `${words} words`);
});

test("mileage rate guide: Quick answer box of 2-4 sentences renders above the body", () => {
  const qa = a.quickAnswer ?? "";
  const sentences = qa.split(/(?<=[.?!])\s+/).filter(Boolean).length;
  assert.ok(sentences >= 2 && sentences <= 4, `${sentences} sentences`);
  const box = /<div data-quick-answer[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? "";
  assert.match(box, /Quick answer/);
  assert.equal(unescape(/<p class="mt-2[^"]*">([^<]*)<\/p>/.exec(box)?.[1] ?? ""), qa);
  assert.ok(html.indexOf("data-quick-answer") < html.indexOf("<h2"), "box is first");
});

test("mileage rate guide: allowance conditions, T2125 method and logbook rules", () => {
  for (const re of [
    /section 7306 of the Income Tax Regulations/,
    /based only on business kilometres/,
    /flat-rate allowance not based on the number of kilometres driven/,
    /did not receive a non-taxable allowance for motor vehicle expenses/,
    /line 9281 of Form T2125/,
    /Chart A/,
    /line 9936/,
    /date, the destination, the purpose and the number of kilometres driven/,
    /within 10% of the base year/,
    /\$6,000 × 40% = \$2,400/,
  ])
    assert.match(text, re, String(re));
});

test("mileage rate guide: How ReceiptOne helps box, 3-5 landing-site features, before the FAQ", () => {
  const NOT_ON_SITE =
    /bank (sync|feed|connect)|sync(s|ing)? (with )?your bank|income tracking|invoic|profit and loss|P&L|payroll|files? your (return|taxes)|per-kilometre (rate|deduction)/i;
  const helps = a.receiptOneHelps!;
  assert.ok(helps.items.length >= 3 && helps.items.length <= 5, `${helps.items.length}`);
  for (const item of helps.items) assert.doesNotMatch(item, NOT_ON_SITE, item);
  assert.equal(helps.link.href, "/ca");
  const at = html.indexOf("data-receiptone-helps");
  assert.ok(at > 0 && at < html.indexOf("Frequently Asked Questions"));
});

test("mileage rate guide: 4-6 FAQ items, FAQPage JSON-LD matches the visible text", () => {
  const faq = mod.articleFaq(a);
  assert.ok(faq.length >= 4 && faq.length <= 6, `${faq.length} FAQ items`);
  const ld = (page.head.scripts ?? [])
    .filter((s) => s.type === "application/ld+json")
    .map((s) => JSON.parse(s.children))
    .find((j) => j["@type"] === "FAQPage");
  assert.ok(ld, "emits FAQPage");
  const emitted = ld.mainEntity.map((e: { name: string; acceptedAnswer: { text: string } }) => ({
    q: e.name,
    a: e.acceptedAnswer.text,
  }));
  assert.deepEqual(emitted, faq);
  for (const { q, a: answer } of faq) assert.ok(text.includes(`${q} ${answer}`), q);
});

test("mileage rate guide: links the mileage pillar, the log template, the T2125 guide and the drivers guide; all resolve", () => {
  const hrefs = [...html.matchAll(/<a\s[^>]*href="(\/[^"]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) assert.ok(routeExists(href), `${href} is a live route`);
  for (const want of [
    "/articles/mileage-deduction-canada-freelancers",
    "/ca/mileage-log-template",
    "/articles/t2125-form-guide-canada",
    "/articles/tax-deductions-rideshare-delivery-drivers-canada",
  ])
    assert.ok(hrefs.includes(want), `links ${want}`);
});

test("mileage rate guide: sources on canada.ca only, with the disclaimer", () => {
  const sources = a.body.filter((b) => b.type === "sources") as Extract<
    Block,
    { type: "sources" }
  >[];
  assert.equal(sources.length, 1);
  assert.equal(a.body.at(-1)?.type, "sources", "sources close the article");
  for (const { href } of sources[0].links) assert.match(href, /^https:\/\/www\.canada\.ca\//, href);
  assert.match(sources[0].checked, /This is general information, not tax advice\.$/);
  const external = [...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  for (const href of external) assert.match(href, /^https:\/\/www\.canada\.ca\//, href);
});

test("mileage rate guide: no banned wording, emoji, US spelling or long dashes", () => {
  const BANNED = [
    /game[- ]changer/i,
    /seamless/i,
    /effortless/i,
    /hassle[- ]free/i,
    /stress[- ]free/i,
    /\bunlock/i,
    /supercharge/i,
    /let's dive in/i,
    /the bottom line/i,
    /\bmost (freelancers|self-employed|people|canadians|drivers)\b/i,
    /\bkilometer/i,
    /\blicense\b/i,
    /\p{Extended_Pictographic}/u,
  ];
  const all = [a.title, a.excerpt, a.image.alt, text].join("\n");
  for (const re of BANNED) assert.doesNotMatch(all, re, String(re));
  // The only en dash allowed is the one in the CRA page title "Line 22900 – ...".
  assert.doesNotMatch([a.title, a.excerpt, a.quickAnswer, text].join("\n"), /—/);
});

test("mileage rate guide: own 1280x720 hero, card and og files, with alt text and credit", () => {
  assert.equal(a.image.path, `/articles/${SLUG}.webp`);
  assert.equal(a.image.width, 1280);
  assert.equal(a.image.height, 720);
  assert.ok(a.image.alt.length > 0 && a.image.alt.length < 120);
  for (const suffix of [".webp", "-card.webp", "-og.jpg"]) {
    const file = resolve("public/articles", `${SLUG}${suffix}`);
    assert.ok(existsSync(file) && statSync(file).size > 0, `${file} exists`);
  }
  const others = mod.ARTICLES.filter((o) => o.slug !== SLUG).map((o) => o.image.path);
  assert.ok(!others.includes(a.image.path), "photo not shared with another article");
  const credits = readFileSync("docs/image-credits.md", "utf8");
  assert.match(
    credits,
    new RegExp(`^\\| ${SLUG} \\| .*pixabay\\.com/photos/.*\\| 2026-12-19 \\|$`, "m"),
  );
  const ids = [...credits.matchAll(/\| (\d+) \| [^|]+ \| \d{4}-\d{2}-\d{2} \|$/gm)].map(
    (m) => m[1],
  );
  assert.equal(new Set(ids).size, ids.length, "no Pixabay image used twice");
});

test("mileage rate guide: in /articles Part 04, linked once from the mileage pillar and the drivers guide", async () => {
  const parts = readFileSync("src/lib/articles.parts.ts", "utf8");
  const mileage = /id: "mileage"[\s\S]*?slugs: \[([\s\S]*?)\]/.exec(parts)?.[1] ?? "";
  assert.ok(mileage.includes(`"${SLUG}"`), "listed in Part 04");

  const hub = await mod.render("/articles/", "/articles", {});
  const at = hub.html.indexOf('data-part="mileage"');
  const next = hub.html.indexOf('data-part="compare"');
  assert.ok(hub.html.slice(at, next).includes(`href="${PATH}"`), "card in Part 04 on /articles");

  for (const slug of [
    "mileage-deduction-canada-freelancers",
    "tax-deductions-rideshare-delivery-drivers-canada",
  ]) {
    const p = await mod.render("/articles/$slug", `/articles/${slug}`, { slug });
    assert.equal(articleHtml(p).split(`href="${PATH}"`).length - 1, 1, `one link from ${slug}`);
  }
});

test("mileage rate guide: sitemap lists it with lastmod 2026-12-23", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  assert.match(
    xml,
    new RegExp(`<loc>https://receipt-one\\.com${PATH}</loc><lastmod>2026-12-23</lastmod>`),
  );
});
