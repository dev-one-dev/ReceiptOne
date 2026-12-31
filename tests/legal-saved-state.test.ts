import { test } from "node:test";
import assert from "node:assert/strict";

// @ts-expect-error -- plain .mjs build script, no type declarations
import { loadTs } from "../scripts/lib/load-ts.mjs";

/**
 * What /terms and /privacy keep in the browser between visits: the ids of the
 * parts and sections the reader has closed. Everything else is shown open,
 * also a section added after the record was saved. The record written while
 * sections started closed listed the open ids, and no open section whether the
 * reader chose that or not, so its `sections` must not collapse the page for a
 * returning reader.
 */

type Ids = { parts: string[]; sections: string[] };

const { restore, serialize } = (await loadTs(`
  export {
    openIdsFromSaved as restore,
    serializeLegalState as serialize,
  } from "@/components/site/legal/saved-state";
`)) as {
  restore: (raw: string | null, all: Ids) => Ids;
  serialize: (all: Ids, open: { parts: Set<string>; sections: Set<string> }) => string;
};

const ALL: Ids = {
  parts: ["part-a", "part-b"],
  sections: ["section-1", "section-2", "section-2-6", "section-3"],
};
const open = (parts: string[], sections: string[]) => ({
  parts: new Set(parts),
  sections: new Set(sections),
});

test("legal saved state: what the page writes is read back as written", () => {
  const raw = serialize(ALL, open(["part-a"], ["section-1", "section-2-6"]));
  assert.deepEqual(restore(raw, ALL), {
    parts: ["part-a"],
    sections: ["section-1", "section-2-6"],
  });
});

test("legal saved state: a first visit stores nothing as closed", () => {
  const raw = serialize(ALL, open(ALL.parts, ALL.sections));
  assert.deepEqual(JSON.parse(raw), { closedParts: [], closedSections: [] });
  assert.deepEqual(restore(raw, ALL), ALL);
});

test("legal saved state: a reader's own 'Collapse all' is kept", () => {
  const raw = serialize(ALL, open(ALL.parts, []));
  assert.deepEqual(restore(raw, ALL), { parts: ALL.parts, sections: [] });
});

/**
 * The clause a returning reader most needs to see is the new one. With a list
 * of open ids it was the only one collapsed, its text not in the page at all.
 */
test("legal saved state: a part or section added after the record was saved is open", () => {
  const later: Ids = {
    parts: [...ALL.parts, "part-c"],
    sections: [...ALL.sections, "section-4", "section-4-1"],
  };
  const leftAllOpen = serialize(ALL, open(ALL.parts, ALL.sections));
  assert.deepEqual(restore(leftAllOpen, later), later);

  const closedOneOfEach = serialize(ALL, open(["part-a"], ["section-1", "section-2", "section-3"]));
  assert.deepEqual(restore(closedOneOfEach, later), {
    parts: ["part-a", "part-c"],
    sections: ["section-1", "section-2", "section-3", "section-4", "section-4-1"],
  });

  const collapsedAll = serialize(ALL, open(ALL.parts, []));
  assert.deepEqual(restore(collapsedAll, later).sections, ["section-4", "section-4-1"]);
});

test("legal saved state: only the document's own ids are stored and restored", () => {
  // A link to an anchor opens whatever the hash names, a section or not.
  const raw = serialize(ALL, open(ALL.parts, [...ALL.sections, "not-a-section"]));
  assert.deepEqual(JSON.parse(raw), { closedParts: [], closedSections: [] });
  // A section that has since been removed from the document.
  const gone = JSON.stringify({ closedParts: ["part-z"], closedSections: ["section-9"] });
  assert.deepEqual(restore(gone, ALL), ALL);
});

test("legal saved state: a record from before sections started open keeps its closed parts only", () => {
  // That page listed the open ids. Its `sections` were empty on every visit.
  const before = JSON.stringify({ parts: ["part-a"], sections: [] });
  assert.deepEqual(restore(before, ALL), { parts: ["part-a"], sections: ALL.sections });
  const withOneOpen = JSON.stringify({ parts: [], sections: ["section-3"] });
  assert.deepEqual(restore(withOneOpen, ALL), { parts: [], sections: ALL.sections });
  const untouched = JSON.stringify({ parts: ALL.parts, sections: [] });
  assert.deepEqual(restore(untouched, ALL), ALL);
});

test("legal saved state: nothing saved, or something unreadable, leaves everything open", () => {
  for (const raw of [null, "", "not json", "null", "[]", "7", '"text"', "{}"])
    assert.deepEqual(restore(raw, ALL), ALL, String(raw));
  const wrongTypes = JSON.stringify({ closedParts: "part-a", closedSections: [1, 2], parts: 7 });
  assert.deepEqual(restore(wrongTypes, ALL), ALL);
});
