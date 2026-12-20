import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { loadArticleRenderer, pageText, type Rendered } from "./lib/render-articles.ts";

/**
 * The phone and internet deductions guide added on 2026-12-19 (CA only, Tax
 * Deductions, src/lib/articles.phone-internet.ts). Same standard as the other
 * CA guides: Quick answer, How ReceiptOne helps box, 4-6 FAQ items matching
 * the FAQPage JSON-LD, internal links that resolve, canada.ca-only sources with
 * the disclaimer, no banned wording, its own image files and credit. SEO built
 * in: primary keyword "phone and internet deduction self-employed Canada" in
 * the title, quick answer and description; question H2s. Placement: /articles
 * Part 01, one link each from the home office and self-employed deductions
 * guides (and the deductions guide's French twin), sitemap dated 2026-12-19.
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
}>("phone-internet-article-test");

const SLUG = "phone-internet-deduction-self-employed-canada";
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

const KW = /phone and internet deduction for self-employed (people )?in Canada/i;

test("phone guide: CA-only Tax Deductions article dated 2026-12-19, year only in the SEO title", () => {
  assert.ok(a, "in ARTICLES");
  assert.equal(a.category, "Tax Deductions");
  assert.equal(a.regions, undefined, "defaults to CA only");
  assert.equal(a.publishedAt, "2026-12-19");
  assert.equal(a.updatedAt, "2026-12-19");
  assert.ok(!mod.US_ARTICLES.some((u) => u.slug === SLUG), "not a US article");
  assert.ok(page.matched, "renders");
  assert.equal(a.title, "Deduct Phone & Internet When Self-Employed in Canada (2026)");
  assert.ok(a.title.length <= 60, `title ${a.title.length}`);
  assert.equal(a.displayTitle, "Phone and Internet Deductions for the Self-Employed in Canada");
  assert.ok(a.excerpt.length >= 120 && a.excerpt.length <= 155, `excerpt ${a.excerpt.length}`);
  assert.equal(
    a.excerpt,
    "Self-employed in Canada? Claim the business share of your phone and internet on T2125, buy the phone through CCA, and claim ITCs if GST/HST registered.",
  );
});

test("phone guide: 40-60 word quick answer with the keyword, question H2s, keyword alt", () => {
  const qa = a.quickAnswer ?? "";
  const words = qa.split(/\s+/).filter(Boolean).length;
  assert.ok(words >= 40 && words <= 60, `quick answer ${words} words`);
  assert.match(qa, KW);
  const box = /<div data-quick-answer[^>]*>([\s\S]*?)<\/div>/.exec(html)?.[1] ?? "";
  assert.equal(unescape(/<p class="mt-2[^"]*">([^<]*)<\/p>/.exec(box)?.[1] ?? ""), qa);
  assert.ok(html.indexOf("data-quick-answer") < html.indexOf("<h2"), "box is first");
  const h2s = a.body.filter((b) => b.type === "h2").map((b) => b.text ?? "");
  assert.deepEqual(h2s, [
    "Can I Deduct My Cell Phone and Internet If I'm Self-Employed?",
    "How Do I Work Out the Business Use of My Phone?",
    "Can I Deduct the Cost of a New Phone?",
    "Where Does an Internet Expense Go on T2125?",
    "Is Internet Part of the Home Office Deduction?",
    "Can I Claim GST/HST Input Tax Credits on Phone and Internet Bills?",
    "How Much Can I Claim? A Worked Example",
    "What If I'm an Employee, Not Self-Employed?",
    "Frequently Asked Questions",
  ]);
  assert.match(a.image.alt, /phone and internet deduction/);
  assert.equal(page.html.match(/<h1[\s>]/g)?.length, 1, "one H1");
});

test("phone guide: 1,200-2,000 words", () => {
  const words = mod.articleWordCount(a);
  assert.ok(words >= 1200 && words <= 2000, `${words} words`);
});

test("phone guide: T4002 rules, CCA class, home office and ITC bands as read on canada.ca", () => {
  for (const re of [
    /percentage of airtime expenses for a cellphone you use to earn your business income/,
    /not to deduct the basic monthly rate of your home telephone/,
    /separate telephone for business calls only, you can deduct its basic monthly rate/,
    /Home internet is not named in T4002/,
    /The CRA doesn't set a fixed method for the self-employed/,
    /you cannot deduct the cost/,
    /Class 8, with a CCA rate of 20%/,
    /specifically excludes electronic communication devices/,
    /line 9220/,
    /line 9936/,
    /cannot be claimed anywhere else on the form/,
    /90% or more/,
    /10% or less/,
    /more than 50% commercial use gives a full input tax credit/,
    /\$960 a year × 60% = \$576/,
    /\$840 a year × 40% = \$336/,
    /Total on line 9220: \$912/,
    /Form T2200/,
  ])
    assert.match(text, re, String(re));
});

test("phone guide: How ReceiptOne helps box before the FAQ, landing-site features only", () => {
  const NOT_ON_SITE =
    /bank (sync|feed|connect)|income tracking|invoic|profit and loss|payroll|files? your (return|taxes)/i;
  const helps = a.receiptOneHelps!;
  assert.ok(helps.items.length >= 3 && helps.items.length <= 5);
  for (const item of helps.items) assert.doesNotMatch(item, NOT_ON_SITE, item);
  assert.equal(helps.link.href, "/ca");
  const at = html.indexOf("data-receiptone-helps");
  assert.ok(at > 0 && at < html.indexOf("Frequently Asked Questions"));
});

test("phone guide: 5 FAQ items, FAQPage JSON-LD matches the visible text; Article and BreadcrumbList", () => {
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
  assert.equal(art.dateModified, "2026-12-19");
  assert.equal(art.headline, a.title);
  const crumbs = ld.find((j) => j["@type"] === "BreadcrumbList");
  assert.equal(crumbs.itemListElement.at(-1).item, `https://receipt-one.com${PATH}`);
});

test("phone guide: links the home office, deductions, T2125 and GST/HST guides; all resolve", () => {
  const hrefs = [...html.matchAll(/<a\s[^>]*href="(\/[^"]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) assert.ok(routeExists(href), `${href} is a live route`);
  for (const want of [
    "/articles/home-office-deduction-canadian-freelancers",
    "/articles/self-employed-tax-deductions-canada",
    "/articles/t2125-form-guide-canada",
    "/articles/track-gst-hst-business-expenses",
  ])
    assert.ok(hrefs.includes(want), `links ${want}`);
});

test("phone guide: sources on canada.ca only, with the disclaimer", () => {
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

test("phone guide: no banned wording, emoji, US spelling or long dashes", () => {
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

test("phone guide: own 1280x720 hero, card and og files, with alt text and credit", () => {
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

test("phone guide: in /articles Part 01, linked once from the home office and deductions guides", async () => {
  const parts = readFileSync("src/lib/articles.parts.ts", "utf8");
  const filing = /id: "filing"[\s\S]*?slugs: \[([\s\S]*?)\]/.exec(parts)?.[1] ?? "";
  assert.ok(filing.includes(`"${SLUG}"`), "listed in Part 01");
  const hub = await mod.render("/articles/", "/articles", {});
  const at = hub.html.indexOf('data-part="filing"');
  const next = hub.html.indexOf('data-part="bookkeeping"');
  assert.ok(hub.html.slice(at, next).includes(`href="${PATH}"`), "card in Part 01");
  for (const slug of [
    "home-office-deduction-canadian-freelancers",
    "self-employed-tax-deductions-canada",
  ]) {
    const p = await mod.render("/articles/$slug", `/articles/${slug}`, { slug });
    assert.equal(articleHtml(p).split(`href="${PATH}"`).length - 1, 1, `one link from ${slug}`);
  }
});

test("phone guide: sitemap lists it with lastmod 2026-12-19", () => {
  const xml = readFileSync("public/sitemap.xml", "utf8");
  assert.match(
    xml,
    new RegExp(`<loc>https://receipt-one\\.com${PATH}</loc><lastmod>2026-12-19</lastmod>`),
  );
});
