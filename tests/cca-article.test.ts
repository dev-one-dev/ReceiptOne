import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { loadArticleRenderer, pageText, type Rendered } from "./lib/render-articles.ts";

/**
 * The capital cost allowance guide added on 2026-12-19 (CA only, Tax
 * Deductions, src/lib/articles.cca.ts). Same standard as the other CA guides:
 * Quick answer, How ReceiptOne helps box, 4-6 FAQ items matching the FAQPage
 * JSON-LD, internal links that resolve, canada.ca-only sources with the
 * disclaimer, no banned wording, its own image files and credit. SEO built in:
 * primary keyword "capital cost allowance self-employed Canada" in the title,
 * quick answer and description; question H2s; a table of classes and rates.
 * Placement: /articles Part 01, one link each from the T2125 guide (and its
 * French twin, which links the French CCA guide) and the phone and internet guide, sitemap dated
 * 2026-12-19.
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
}>("cca-article-test");

const SLUG = "capital-cost-allowance-self-employed-canada";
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

const KW = /capital cost allowance for (the )?self-employed (people )?in Canada/i;

test("CCA guide: CA-only Tax Deductions article dated 2026-12-19, year only in the SEO title", () => {
  assert.ok(a, "in ARTICLES");
  assert.equal(a.category, "Tax Deductions");
  assert.equal(a.regions, undefined, "defaults to CA only");
  assert.equal(a.publishedAt, "2026-12-19");
  assert.equal(a.updatedAt, "2026-12-23");
  assert.ok(!mod.US_ARTICLES.some((u) => u.slug === SLUG), "not a US article");
  assert.ok(page.matched, "renders");
  assert.equal(a.title, "Capital Cost Allowance When Self-Employed in Canada (2026)");
  assert.ok(a.title.length <= 60, `title ${a.title.length}`);
  assert.equal(a.displayTitle, "Capital Cost Allowance When Self-Employed in Canada");
  assert.ok(a.excerpt.length >= 120 && a.excerpt.length <= 155, `excerpt ${a.excerpt.length}`);
  assert.match(a.excerpt, /^Capital cost allowance for the self-employed in Canada/);
});

test("CCA guide: 40-60 word quick answer with the keyword, question H2s, keyword alt", () => {
  const qa = a.quickAnswer ?? "";
  const words = qa.split(/\s+/).filter(Boolean).length;
  assert.ok(words >= 40 && words <= 60, `quick answer ${words} words`);
  assert.match(qa, KW);
  const box = /<div data-quick-answer[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? "";
  assert.equal(unescape(/<p class="mt-2[^"]*">([^<]*)<\/p>/.exec(box)?.[1] ?? ""), qa);
  assert.ok(html.indexOf("data-quick-answer") < html.indexOf("<h2"), "box is first");
  const h2s = a.body.filter((b) => b.type === "h2").map((b) => b.text ?? "");
  assert.deepEqual(h2s, [
    "Can I Deduct a Laptop in One Year If I'm Self-Employed?",
    "Which CCA Class Does My Equipment Go In?",
    "How Does the Half-Year Rule Work for CCA?",
    "Are There Faster Write-Offs for Equipment Bought in 2026?",
    "How Do I Claim CCA on a Vehicle?",
    "What If I Use the Equipment Personally Too?",
    "Where Does CCA Go on Form T2125?",
    "Do I Have to Claim CCA Every Year?",
    "What Happens When I Sell or Dispose of Equipment?",
    "How Much CCA Can I Claim on a Laptop? A Worked Example",
    "Frequently Asked Questions",
  ]);
  assert.match(a.image.alt, /capital cost allowance/);
  assert.equal(page.html.match(/<h1[\s>]/g)?.length, 1, "one H1");
});

test("CCA guide: 1,200-2,000 words", () => {
  const words = mod.articleWordCount(a);
  assert.ok(words >= 1200 && words <= 2000, `${words} words`);
});

test("CCA guide: classes, rates, ceilings and rules as read on canada.ca", () => {
  const table = a.body.find((b) => b.type === "table") as Extract<Block, { type: "table" }>;
  assert.deepEqual(
    table.rows.map((r) => [r[0], r[1]]),
    [
      ["Class 50", "55%"],
      ["Class 8", "20%"],
      ["Class 10", "30%"],
      ["Class 10.1", "30%"],
      ["Class 12", "100%"],
      ["Class 54", "30%"],
    ],
  );
  assert.match(html, /<table[\s\S]*Class 10\.1[\s\S]*<\/table>/, "rendered as an HTML table");
  for (const re of [
    /deduct their cost over a period of several years/,
    /\$39,000 before tax if acquired in 2026, \$38,000 if acquired in 2025/,
    /\$61,000 plus sales taxes/,
    /From January 1, 2027, the Class 10\.1 ceiling is \$40,000/,
    /Class 12 specifically excludes electronic communication devices and electronic data processing equipment/,
    /list each Class 10\.1 vehicle separately/,
    /only on one-half of your net additions to a class/,
    /acquired after November 20, 2018 that becomes available for use before 2028/,
    /two times the normal first-year deduction/,
    /under proposed changes, new additions of Class 50 property acquired after April 15, 2024 that become available for use before 2027 are eligible for an enhanced first-year deduction of 100%/,
    /acquired on or after September 15, 2026/,
    /property has to be available for use before 2025/,
    /from \$38,000 to \$39,000, before tax, for vehicles \(new and used\) acquired on or after January 1, 2026/,
    /line 9925/,
    /line 9926/,
    /line 9936/,
    /from zero to the maximum allowed/,
    /line 8230/,
    /line 9270/,
    /do not apply to passenger vehicles in Class 10\.1/,
    /\$1,600 × 50% × 55% = \$440/,
    /\$880 in 2026, then 55% of the remaining \$720 = \$396 in 2027/,
  ])
    assert.match(text, re, String(re));
});

test("CCA guide: How ReceiptOne helps box before the FAQ, landing-site features only", () => {
  const NOT_ON_SITE =
    /bank (sync|feed|connect)|income tracking|invoic|profit and loss|payroll|files? your (return|taxes)/i;
  const helps = a.receiptOneHelps!;
  assert.ok(helps.items.length >= 3 && helps.items.length <= 5);
  for (const item of helps.items) assert.doesNotMatch(item, NOT_ON_SITE, item);
  assert.equal(helps.link.href, "/ca");
  const at = html.indexOf("data-receiptone-helps");
  assert.ok(at > 0 && at < html.indexOf("Frequently Asked Questions"));
});

test("CCA guide: 5 FAQ items, FAQPage JSON-LD matches the visible text; Article and BreadcrumbList", () => {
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
  assert.equal(art.datePublished, "2026-12-19");
  assert.equal(art.dateModified, "2026-12-23");
  assert.equal(art.headline, a.title);
  const crumbs = ld.find((j) => j["@type"] === "BreadcrumbList");
  assert.equal(crumbs.itemListElement.at(-1).item, `https://receipt-one.com${PATH}`);
});

test("CCA guide: links the T2125, deductions, mileage and phone guides; all resolve", () => {
  const hrefs = [...html.matchAll(/<a\s[^>]*href="(\/[^"]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) assert.ok(routeExists(href), `${href} is a live route`);
  for (const want of [
    "/articles/t2125-form-guide-canada",
    "/articles/self-employed-tax-deductions-canada",
    "/articles/mileage-deduction-canada-freelancers",
    "/articles/phone-internet-deduction-self-employed-canada",
  ])
    assert.ok(hrefs.includes(want), `links ${want}`);
});

test("CCA guide: sources on canada.ca only, with the disclaimer", () => {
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

test("CCA guide: no banned wording, emoji, US spelling or long dashes", () => {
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

test("CCA guide: own 1280x720 hero, card and og files, with alt text and credit", () => {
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
    new RegExp(`^\\| ${SLUG} \\| .*pixabay\\.com/photos/.*\\| 2026-12-19 \\|$`, "m"),
  );
  const ids = [...credits.matchAll(/\| (\d+) \| [^|]+ \| \d{4}-\d{2}-\d{2} \|$/gm)].map(
    (m) => m[1],
  );
  assert.equal(new Set(ids).size, ids.length, "no Pixabay image used twice");
});

test("CCA guide: in /articles Part 01, linked once from the T2125 and phone guides", async () => {
  const parts = readFileSync("src/lib/articles.parts.ts", "utf8");
  const filing = /id: "filing"[\s\S]*?slugs: \[([\s\S]*?)\]/.exec(parts)?.[1] ?? "";
  assert.ok(filing.includes(`"${SLUG}"`), "listed in Part 01");
  const hub = await mod.render("/articles/", "/articles", {});
  const at = hub.html.indexOf('data-part="filing"');
  const next = hub.html.indexOf('data-part="bookkeeping"');
  assert.ok(hub.html.slice(at, next).includes(`href="${PATH}"`), "card in Part 01");
  for (const slug of ["t2125-form-guide-canada", "phone-internet-deduction-self-employed-canada"]) {
    const p = await mod.render("/articles/$slug", `/articles/${slug}`, { slug });
    assert.equal(articleHtml(p).split(`href="${PATH}"`).length - 1, 1, `one link from ${slug}`);
  }
});

test("CCA guide: sitemap lists it with lastmod 2026-12-23", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  assert.match(
    xml,
    new RegExp(`<loc>https://receipt-one\\.com${PATH}</loc><lastmod>2026-12-23</lastmod>`),
  );
});

test("CCA guide: the T2125 guide's French twin links the French CCA guide, no (en anglais)", () => {
  const src = readFileSync("src/lib/articles.fr.ts", "utf8");
  assert.ok(!src.includes(`"${PATH}"`), "no English-only link left");
  const t2125 = src.slice(
    src.indexOf('enSlug: "t2125-form-guide-canada"'),
    src.indexOf('enSlug: "self-employed-tax-deductions-canada"'),
  );
  assert.match(
    t2125,
    /label:\s*"Lisez notre guide sur la déduction pour amortissement des travailleurs autonomes\.",\s*href: frArticle\("capital-cost-allowance-self-employed-canada"\)/,
  );
});
