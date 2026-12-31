/**
 * What /terms and /privacy (and /fr/terms, /fr/privacy) keep in localStorage
 * between visits: the ids of the parts and sections the reader has closed.
 * Pure functions, so the tests can read them without a browser.
 *
 * Everything starts open and only what was closed is stored. A part or section
 * added to a document later is in no saved record, so a returning reader gets
 * it open, not as the one collapsed clause on the page.
 *
 * While sections started closed, the record listed the open ids instead, as
 * `parts` and `sections`, and the page wrote an empty `sections` on every
 * visit, whether the reader had collapsed anything or not. Those `sections`
 * are ignored: otherwise every returning reader would get a collapsed page
 * they never asked for. A closed part was always the reader's own choice, so a
 * part that such a record leaves out stays closed.
 */

/** Ids of a document's parts and sections: all of them, or the open ones. */
export type LegalIds = { parts: readonly string[]; sections: readonly string[] };

const idList = (value: unknown): string[] | undefined =>
  Array.isArray(value) && value.every((id) => typeof id === "string") ? value : undefined;

/** The saved record, or an empty one when nothing readable is saved. */
function readRecord(raw: string | null): Record<string, unknown> {
  if (!raw) return {};
  try {
    const record: unknown = JSON.parse(raw);
    return typeof record === "object" && record !== null ? (record as Record<string, unknown>) : {};
  } catch {
    return {}; // corrupted state: start from the defaults
  }
}

const without = (ids: readonly string[], closed: readonly string[] = []) =>
  ids.filter((id) => !closed.includes(id));

/** The parts and sections to show open: all of them except those saved as closed. */
export function openIdsFromSaved(
  raw: string | null,
  all: LegalIds,
): { parts: string[]; sections: string[] } {
  const record = readRecord(raw);
  const closedParts = idList(record.closedParts);
  const openPartsBefore = closedParts ? undefined : idList(record.parts);
  return {
    parts: openPartsBefore
      ? all.parts.filter((id) => openPartsBefore.includes(id))
      : without(all.parts, closedParts),
    sections: without(all.sections, idList(record.closedSections)),
  };
}

/** The record to store: which of the document's parts and sections are not open. */
export function serializeLegalState(
  all: LegalIds,
  open: { parts: ReadonlySet<string>; sections: ReadonlySet<string> },
): string {
  return JSON.stringify({
    closedParts: all.parts.filter((id) => !open.parts.has(id)),
    closedSections: all.sections.filter((id) => !open.sections.has(id)),
  });
}
