import { test } from "node:test";
import assert from "node:assert/strict";
// @ts-expect-error -- plain .mjs helper without types
import { loadTs } from "../scripts/lib/load-ts.mjs";

/**
 * The two guides that compare ReceiptOne with QuickBooks, revised 2026-12-21:
 * the QuickBooks Online, Xero and FreshBooks integrations are live (one way,
 * ReceiptOne to the accounting app), e-mail forwarding is live, and bank
 * statements can be uploaded and matched to receipts. There is still no live
 * bank feed, and Plaid and Wealthsimple are never offered as available.
 */
type Block = { type: string; text?: string; items?: string[]; rows?: string[][] };
const { ARTICLES } = (await loadTs(`export { ARTICLES } from "@/lib/articles";`)) as {
  ARTICLES: { slug: string; updatedAt: string; body: Block[] }[];
};

const textOf = (slug: string) => {
  const a = ARTICLES.find((x) => x.slug === slug);
  assert.ok(a, slug);
  return {
    article: a,
    text: a.body
      .flatMap((b) => [b.text ?? "", ...(b.items ?? []), ...(b.rows ?? []).flat()])
      .join("\n"),
  };
};

const STALE = [
  /Email forwarding is not available/i,
  /bookkeeper or accountant to bring across/i,
  /will not catch a card charge/i,
  /will not match receipts to card transactions/i,
  /no bank sync/i,
  /Plaid|Wealthsimple/,
  /two-way sync|real-time/i,
  /tracks expenses only|no income, and no GST|automatic sync|tax you collect is not tracked/i,
  /—/,
];

for (const slug of ["quickbooks-vs-receiptone-canada", "receipt-scanner-apps-canada-comparison"]) {
  test(`accounting guides: ${slug} has no stale claims and a new date`, () => {
    const { article, text } = textOf(slug);
    assert.equal(article.updatedAt, "2026-12-29");
    // The sources callouts quote vendor pages with an em dash; check the rest.
    const own = text
      .split("\n")
      .filter((l) => !l.startsWith("Sources:"))
      .join("\n");
    for (const re of STALE) assert.ok(!re.test(own), `${slug} has no ${re}`);
    assert.match(own, /no live bank feed/);
    assert.match(own, /QuickBooks Online[^.]*Xero[^.]*FreshBooks/);
  });
}

test("accounting guides: QuickBooks guide describes the live integration", () => {
  const { text } = textOf("quickbooks-vs-receiptone-canada");
  for (const phrase of [
    "Integrations in the ReceiptOne web app",
    "as an expense or a bill, whichever you choose, with the receipt image or PDF attached",
    "Recoverable GST, HST and QST go on the matching QuickBooks tax code",
    "PST is booked as part of the cost",
    "Xero and FreshBooks are supported",
    "upload a bank or card statement",
  ])
    assert.ok(text.includes(phrase), `has "${phrase}"`);
});

test("accounting guides: scanner comparison says e-mail forwarding is available", () => {
  const { text } = textOf("receipt-scanner-apps-canada-comparison");
  assert.match(text, /e-mail forwarding to your own receipt address/);
});
