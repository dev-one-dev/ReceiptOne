import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadTs } from "../scripts/lib/load-ts.mjs";

/**
 * middleware.ts status codes: the geo redirect on the bare "/" is temporary
 * (302, it depends on the visitor), every other redirect stays permanent (301).
 */

const { middleware, matcher, appUrl, US_SITE_ENABLED } = (await loadTs(`
  import middleware, { config } from "./middleware";
  export { appUrl } from "@/lib/external";
  export { US_SITE_ENABLED } from "@/lib/us-site";
  export { middleware };
  export const matcher = config.matcher;
`)) as {
  middleware: (r: Request) => Response;
  matcher: string[];
  appUrl: (p: string) => string;
  US_SITE_ENABLED: boolean;
};

const ORIGIN = "https://receipt-one.com";
const VARY = "Accept-Language, X-Vercel-IP-Country";

function root(headers: Record<string, string>) {
  return middleware(new Request(`${ORIGIN}/`, { headers }));
}

test("middleware: / is a 302 geo redirect, Location and Vary unchanged", () => {
  const cases: [Record<string, string>, string][] = [
    // /us only while the US site is on (src/lib/us-site.ts).
    [{ "x-vercel-ip-country": "US" }, US_SITE_ENABLED ? "/us" : "/ca"],
    [{ "x-vercel-ip-country": "US", "accept-language": "fr" }, US_SITE_ENABLED ? "/us" : "/ca"],
    [
      { "x-vercel-ip-country": "US", cookie: "region=us; ro_region=us; country=US" },
      US_SITE_ENABLED ? "/us" : "/ca",
    ],
    [{ "x-vercel-ip-country": "CA", "accept-language": "fr-CA,fr;q=0.9,en;q=0.8" }, "/fr"],
    [{ "x-vercel-ip-country": "CA", "accept-language": "en-CA,fr;q=0.9" }, "/ca"],
    [{ "x-vercel-ip-country": "FR", "accept-language": "fr" }, "/ca"],
    [{}, "/ca"],
  ];
  for (const [headers, path] of cases) {
    const res = root(headers);
    assert.equal(res.status, 302, JSON.stringify(headers));
    assert.equal(res.headers.get("location"), `${ORIGIN}${path}`, JSON.stringify(headers));
    assert.equal(res.headers.get("vary"), VARY);
  }
});

test("middleware: /us/faq and /us/contact are 307s to the shared pages while /us is on hold", () => {
  for (const [path, to] of [
    ["/us/faq", "/faq"],
    ["/us/faq/", "/faq"],
    ["/us/contact?utm_source=x", "/contact?utm_source=x"],
  ]) {
    const res = middleware(new Request(`${ORIGIN}${path}`)) as Response | undefined;
    if (US_SITE_ENABLED) {
      assert.equal(res, undefined, `${path} is served`);
      continue;
    }
    assert.equal(res?.status, 307, path);
    assert.equal(res?.headers.get("location"), `${ORIGIN}${to}`, path);
  }
});

test("middleware: the other redirects stay 301", () => {
  const cases: [string, string][] = [
    ["/login?ref=abc", appUrl("/login") + "?ref=abc"],
    ["/signup", appUrl("/signup")],
    ["/helpdesk", appUrl("/support")],
    ["/helpdesk/tickets/1", appUrl("/support")],
    ["/articles/how-long-keep-receipts-canada", `${ORIGIN}/articles/cra-receipt-rules-canada`],
  ];
  for (const [path, location] of cases) {
    const res = middleware(new Request(`${ORIGIN}${path}`));
    assert.equal(res.status, 301, path);
    assert.equal(res.headers.get("location"), location, path);
  }
  for (const path of ["/dashboard", "/dashboard/reports"]) {
    assert.equal(middleware(new Request(`${ORIGIN}${path}`)).status, 301, path);
  }
});

/**
 * receipt-one.com/accountants is printed in the readme of the ZIP archives sent
 * to accountants (mobile and portal exports, English and French lines alike).
 * It was never a page; it leads to the accountants page.
 */
test("middleware: /accountants, the link printed in accountant archives, is a 301 to /ca/accountants", () => {
  assert.ok(matcher.includes("/accountants"), "the middleware runs on /accountants");
  const routeTree = readFileSync("src/routeTree.gen.ts", "utf8");
  assert.ok(routeTree.includes("'/ca/accountants': typeof"), "/ca/accountants is a page");
  assert.ok(!routeTree.includes("'/accountants': typeof"), "/accountants is not a page");
  for (const [path, to] of [
    ["/accountants", "/ca/accountants"],
    ["/accountants/", "/ca/accountants"],
    ["/accountants?utm_source=zip", "/ca/accountants?utm_source=zip"],
  ]) {
    const res = middleware(new Request(`${ORIGIN}${path}`));
    assert.equal(res.status, 301, path);
    assert.equal(res.headers.get("location"), `${ORIGIN}${to}`, path);
  }
});
