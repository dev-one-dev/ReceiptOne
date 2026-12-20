import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { loadArticleRenderer, pageText, type Rendered } from "./lib/render-articles.ts";

/**
 * The meals and entertainment 50% rule guide added on 2026-12-20 (CA only,
 * Tax Deductions, src/lib/articles.meals.ts). Same standard as the other CA
 * guides: Quick answer, How ReceiptOne helps box (no claims about the 50%
 * rule), 5 FAQ items matching the FAQPage JSON-LD, internal links that
 * resolve, canada.ca-only sources with the disclaimer, no banned wording, its
 * own image files and credit. SEO built in: primary keyword "meals and
 * entertainment 50% rule Canada" in the title, quick answer and description;
 * question H2s; a table of the CRA's exceptions. Placement: /articles Part 01,
 * one link each from the T2125 and deductions guides (and their French twins,
 * which link the French guide), sitemap dated 2026-12-20.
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
}>("meals-article-test");

const SLUG = "meals-entertainment-50-percent-rule-canada";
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

const KW = /meals and entertainment 50% rule in Canada/i;

test("Meals guide: CA-only Tax Deductions article dated 2026-12-20, year only in the SEO title", () => {
  assert.ok(a, "in ARTICLES");
  assert.equal(a.category, "Tax Deductions");
  assert.equal(a.regions, undefined, "defaults to CA only");
  assert.equal(a.publishedAt, "2026-12-20");
  assert.equal(a.updatedAt, "2026-12-20");
  assert.ok(!mod.US_ARTICLES.some((u) => u.slug === SLUG), "not a US article");
  assert.ok(page.matched, "renders");
  assert.equal(a.title, "Meals and Entertainment 50% Rule in Canada (2026)");
  assert.ok(a.title.length <= 60, `title ${a.title.length}`);
  assert.equal(
    a.displayTitle,
    "The Meals and Entertainment 50% Rule in Canada for the Self-Employed",
  );
  assert.ok(a.excerpt.length >= 120 && a.excerpt.length <= 155, `excerpt ${a.excerpt.length}`);
  assert.match(a.excerpt, /^The meals and entertainment 50% rule in Canada/);
});

test("Meals guide: 40-60 word quick answer with the keyword, question H2s, keyword alt", () => {
  const qa = a.quickAnswer ?? "";
  const words = qa.split(/\s+/).filter(Boolean).length;
  assert.ok(words >= 40 && words <= 60, `quick answer ${words} words`);
  assert.match(qa, KW);
  const box = /<div data-quick-answer[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? "";
  assert.equal(unescape(/<p class="mt-2[^"]*">([^<]*)<\/p>/.exec(box)?.[1] ?? ""), qa);
  assert.ok(html.indexOf("data-quick-answer") < html.indexOf("<h2"), "box is first");
  const h2s = a.body.filter((b) => b.type === "h2").map((b) => b.text ?? "");
  assert.deepEqual(h2s, [
    "What Is the 50% Rule for Meals and Entertainment in Canada?",
    "What Counts as Meals and Entertainment for the CRA?",
    "Are There Exceptions to the 50% Limit?",
    "Is a Client Lunch Tax Deductible in Canada?",
    "Can I Deduct My Own Meals If I'm Self-Employed?",
    "How Does the 50% Limit Affect GST/HST Input Tax Credits?",
    "What Records Should I Keep for Meal Expenses?",
    "Are Client Gifts Meals and Entertainment?",
    "What Are the Most Common Meal Expense Mistakes?",
    "How Much Can I Deduct on a $100 Restaurant Bill? A Worked Example",
    "Frequently Asked Questions",
  ]);
  assert.match(a.image.alt, /50% rule/);
  assert.equal(page.html.match(/<h1[\s>]/g)?.length, 1, "one H1");
});

test("Meals guide: 1,200-2,000 words", () => {
  const words = mod.articleWordCount(a);
  assert.ok(words >= 1200 && words <= 2000, `${words} words`);
});

test("Meals guide: limits, exceptions and ITC rules as read on canada.ca", () => {
  const table = a.body.find((b) => b.type === "table") as Extract<Block, { type: "table" }>;
  assert.deepEqual(
    table.rows.map((r) => [r[0], r[1]]),
    [
      ["Billed to a client", "Full amount"],
      ["Food or entertainment is your business", "Full amount"],
      ["Office party for all employees", "Full amount"],
      ["Charity fund-raiser", "Full amount"],
      ["Employee income or remote work site", "Full amount"],
      ["Construction work camp", "Full amount"],
      ["Long-haul truck drivers", "80%"],
    ],
  );
  assert.match(
    html,
    /<table[\s\S]*Long-haul truck drivers[\s\S]*<\/table>/,
    "rendered as an HTML table",
  );
  for (const re of [
    /50% of the lesser of the amount you incurred and an amount that is reasonable in the circumstances/,
    /up to six such events a year/,
    /at least 30 km from an urban centre of 40,000 or more/,
    /at least 24 continuous hours/,
    /at least 160 kilometres away/,
    /a flat \$23 a day/,
    /subtract \$50 for each day/,
    /claim 50% of the GST\/HST you pay on those expenses as ITCs/,
    /50% for most businesses and 80% for long-haul truck drivers/,
    /line 104/,
    /six years from the end of the last tax year/,
    /names and business addresses of the customers or other people you entertained/,
    /restaurant gift certificate is an expense for food or beverages/,
    /\$113 × 50% = \$56\.50/,
    /\$13 × 50% = \$6\.50/,
    /\$106\.50 × 50% = \$53\.25/,
  ])
    assert.match(text, re, String(re));
});

test("Meals guide: How ReceiptOne helps box before the FAQ, landing-site features only", () => {
  const NOT_ON_SITE =
    /bank (sync|feed|connect)|income tracking|invoic|profit and loss|payroll|files? your (return|taxes)/i;
  const helps = a.receiptOneHelps!;
  assert.ok(helps.items.length >= 3 && helps.items.length <= 5);
  for (const item of helps.items) {
    assert.doesNotMatch(item, NOT_ON_SITE, item);
    assert.doesNotMatch(item, /50|allowable|limit|calculat/i, `no 50% rule claim: ${item}`);
  }
  assert.equal(helps.link.href, "/ca");
  const at = html.indexOf("data-receiptone-helps");
  assert.ok(at > 0 && at < html.indexOf("Frequently Asked Questions"));
});

test("Meals guide: 5 FAQ items, FAQPage JSON-LD matches the visible text; Article and BreadcrumbList", () => {
  const faq = mod.articleFaq(a);
  assert.equal(faq.length, 5);
  const ld = (page.head.scripts ?? [])
    .filter((s) => s.type === "application/ld+json")
    .map((s) => JSON.parse(s.children));
  const faqLd = ld.find((j) => j["@type"] === "FAQPage");
  assert.deepEqual(
    faqLd.mainEntity.map((e: { name: string; acceptedAnswer: { text: string } }) => ({
      q: e.name,
      a: e.acceptedAnswer.text,
    })),
    faq,
  );
  for (const { q, a: answer } of faq) assert.ok(text.includes(`${q} ${answer}`), q);
  const art = ld.find((j) => j["@type"] === "Article");
  assert.equal(art.datePublished, "2026-12-20");
  assert.equal(art.dateModified, "2026-12-20");
  assert.equal(art.headline, a.title);
  const crumbs = ld.find((j) => j["@type"] === "BreadcrumbList");
  assert.equal(crumbs.itemListElement.at(-1).item, `https://receipt-one.com${PATH}`);
});

test("Meals guide: links the T2125, deductions, GST/HST and receipt rules guides; all resolve", () => {
  const hrefs = [...html.matchAll(/<a\s[^>]*href="(\/[^"]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) assert.ok(routeExists(href), `${href} is a live route`);
  for (const want of [
    "/articles/t2125-form-guide-canada",
    "/articles/self-employed-tax-deductions-canada",
    "/articles/track-gst-hst-business-expenses",
    "/articles/cra-receipt-rules-canada",
  ])
    assert.ok(hrefs.includes(want), `links ${want}`);
});

test("Meals guide: sources on canada.ca only, with the disclaimer", () => {
  const sources = a.body.filter((b) => b.type === "sources") as Extract<
    Block,
    { type: "sources" }
  >[];
  assert.equal(sources.length, 1);
  assert.equal(a.body.at(-1)?.type, "sources");
  for (const { href } of sources[0].links) assert.match(href, /^https:\/\/www\.canada\.ca\//, href);
  assert.match(sources[0].checked, /This is general information, not tax advice\.$/);
  const external = [...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  for (const href of external) assert.match(href, /^https:\/\/www\.canada\.ca\//, href);
});

test("Meals guide: no banned wording, emoji, US spelling or long dashes", () => {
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
    /\bmost (freelancers|self-employed|people|canadians|employees)\b/i,
    /\bkilometer/i,
    /\blicense\b/i,
    /\p{Extended_Pictographic}/u,
  ];
  const all = [a.title, a.excerpt, a.image.alt, text].join("\n");
  for (const re of BANNED) assert.doesNotMatch(all, re, String(re));
  assert.doesNotMatch([a.title, a.excerpt, a.quickAnswer, text].join("\n"), /—/);
});

test("Meals guide: own 1280x720 hero, card and og files, with alt text and credit", () => {
  assert.equal(a.image.path, `/articles/${SLUG}.webp`);
  assert.equal(a.image.width, 1280);
  assert.equal(a.image.height, 720);
  assert.ok(a.image.alt.length > 0 && a.image.alt.length < 120);
  for (const suffix of [".webp", "-card.webp", "-og.jpg"]) {
    const file = resolve("public/articles", `${SLUG}${suffix}`);
    assert.ok(existsSync(file) && statSync(file).size > 0, `${file} exists`);
  }
  const credits = readFileSync("docs/image-credits.md", "utf8");
  assert.match(
    credits,
    new RegExp(`^\\| ${SLUG} \\| .*pixabay\\.com/photos/.*\\| 2026-12-20 \\|$`, "m"),
  );
  const ids = [...credits.matchAll(/\| (\d+) \| [^|]+ \| \d{4}-\d{2}-\d{2} \|$/gm)].map(
    (m) => m[1],
  );
  assert.equal(new Set(ids).size, ids.length, "no Pixabay image used twice");
});

test("Meals guide: in /articles Part 01, linked once from the T2125 and deductions guides", async () => {
  const parts = readFileSync("src/lib/articles.parts.ts", "utf8");
  const filing = /id: "filing"[\s\S]*?slugs: \[([\s\S]*?)\]/.exec(parts)?.[1] ?? "";
  assert.ok(filing.includes(`"${SLUG}"`), "listed in Part 01");
  const hub = await mod.render("/articles/", "/articles", {});
  const at = hub.html.indexOf('data-part="filing"');
  const next = hub.html.indexOf('data-part="bookkeeping"');
  assert.ok(hub.html.slice(at, next).includes(`href="${PATH}"`), "card in Part 01");
  for (const slug of ["t2125-form-guide-canada", "self-employed-tax-deductions-canada"]) {
    const p = await mod.render("/articles/$slug", `/articles/${slug}`, { slug });
    assert.equal(articleHtml(p).split(`href="${PATH}"`).length - 1, 1, `one link from ${slug}`);
  }
});

test("Meals guide: sitemap lists it with lastmod 2026-12-20", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  assert.match(
    xml,
    new RegExp(`<loc>https://receipt-one\\.com${PATH}</loc><lastmod>2026-12-20</lastmod>`),
  );
});

test("Meals guide: the French T2125 and deductions twins link the French guide, no (en anglais)", () => {
  const src = readFileSync("src/lib/articles.fr.ts", "utf8");
  assert.ok(!src.includes(`"${PATH}"`), "no English-only link left");
  for (const [from, to] of [
    ['enSlug: "t2125-form-guide-canada"', 'enSlug: "self-employed-tax-deductions-canada"'],
    [
      'enSlug: "self-employed-tax-deductions-canada"',
      'enSlug: "phone-internet-deduction-self-employed-canada"',
    ],
  ]) {
    const block = src.slice(src.indexOf(from), src.indexOf(to));
    const hits = block.split('frArticle("meals-entertainment-50-percent-rule-canada")').length - 1;
    assert.equal(hits, 1, from);
  }
});
