import { test } from "node:test";
import assert from "node:assert/strict";

import {
  buildAttributionDeletions,
  captureAttribution,
  deleteAttribution,
  storeAttribution,
} from "../src/lib/attribution.ts";
import { getConsent, saveConsent, type ConsentChoice } from "../src/lib/consent.ts";

/**
 * ro_attr needs consent: campaign data stays in memory until "Accept all".
 * Runs the client entry points against a fake window and a small cookie jar
 * that honours Domain and Max-Age; any use of web storage throws.
 */

const PARAMS = "?utm_source=test&gclid=TEST123";

function visit(search: string, cookies: Record<string, string> = {}, pathname = "/ca") {
  const jar = new Map(Object.entries(cookies).map(([k, v]) => [`${k}|.receipt-one.com`, v]));
  const writes: string[] = [];
  const storage = new Proxy({}, { get: () => assert.fail("web storage must not be used") });
  Object.assign(globalThis, {
    window: {
      location: { search, pathname, hostname: "receipt-one.com" },
      dispatchEvent: () => true,
      localStorage: storage,
      sessionStorage: storage,
    },
    document: {
      get cookie() {
        return [...jar].map(([k, v]) => `${k.split("|")[0]}=${v}`).join("; ");
      },
      set cookie(line: string) {
        writes.push(line);
        const [pair, ...attrs] = line.split("; ");
        const eq = pair.indexOf("=");
        const domain = attrs.find((a) => a.startsWith("Domain="))?.slice(7) ?? "";
        const key = `${pair.slice(0, eq)}|${domain}`;
        if (attrs.includes("Max-Age=0")) jar.delete(key);
        else jar.set(key, pair.slice(eq + 1));
      },
    },
  });
  captureAttribution(getConsent());
  return {
    attr: () => {
      const v = jar.get("ro_attr|.receipt-one.com");
      return v === undefined ? null : JSON.parse(decodeURIComponent(v));
    },
    writes,
    // What the banner's buttons do (CookieConsent.choose).
    choose: (choice: ConsentChoice) => {
      saveConsent(choice);
      if (choice === "granted") storeAttribution();
      else deleteAttribution();
    },
    navigate: (to: string) =>
      Object.assign(window.location, { search: "", pathname: to } as Partial<Location>),
  };
}

const OLD = encodeURIComponent(JSON.stringify({ utm_source: "old", landing_path: "/" }));

test("no choice: nothing is written", () => {
  const v = visit(PARAMS);
  assert.equal(v.attr(), null);
  assert.ok(v.writes.every((w) => w.startsWith("ro_attr=; ") && w.endsWith("Max-Age=0")));
});

test("no choice: an ro_attr from before is deleted", () => {
  assert.equal(visit("", { ro_attr: OLD }).attr(), null);
});

test("accept: written from memory, with the landing page and time, after a navigation", () => {
  const before = Date.now();
  const v = visit(PARAMS);
  const landed = Date.now();
  v.navigate("/ca/integrations");
  v.choose("granted");
  const { captured_at, ...rest } = v.attr();
  assert.deepEqual(rest, { gclid: "TEST123", utm_source: "test", landing_path: "/ca" });
  const at = Date.parse(captured_at);
  assert.ok(at >= before && at <= landed, "the landing time, not the click's");
  assert.match(
    v.writes.at(-1)!,
    /; Domain=\.receipt-one\.com; Path=\/; Max-Age=7776000; SameSite=Lax; Secure$/,
  );
});

test("accept without campaign params: nothing to write", () => {
  const v = visit("");
  v.choose("granted");
  assert.equal(v.attr(), null);
});

test("decline: never written, and an existing one is deleted", () => {
  const v = visit(PARAMS, { ro_attr: OLD });
  v.choose("denied");
  assert.equal(v.attr(), null);
  assert.ok(!v.writes.some((w) => w.startsWith("ro_attr=%7B")));
  assert.equal(visit(PARAMS, { ro_consent: "denied" }).attr(), null, "next visit too");
});

test("withdrawal: accepting, then declining, deletes it", () => {
  const v = visit(PARAMS);
  v.choose("granted");
  assert.equal(v.attr().gclid, "TEST123");
  v.choose("denied");
  assert.equal(v.attr(), null);
});

test("returning visitor who accepted: written at once; no params leaves it alone", () => {
  assert.equal(visit(PARAMS, { ro_consent: "granted", ro_attr: OLD }).attr().utm_source, "test");
  const v = visit("", { ro_consent: "granted", ro_attr: OLD });
  assert.equal(v.attr().utm_source, "old");
  assert.deepEqual(v.writes, []);
});

test("deletion covers the shared domain on receipt-one.com, host-only elsewhere", () => {
  assert.deepEqual(buildAttributionDeletions("receipt-one.com"), [
    "ro_attr=; Path=/; Max-Age=0",
    "ro_attr=; Domain=.receipt-one.com; Path=/; Max-Age=0",
  ]);
  assert.deepEqual(buildAttributionDeletions("localhost"), ["ro_attr=; Path=/; Max-Age=0"]);
});
