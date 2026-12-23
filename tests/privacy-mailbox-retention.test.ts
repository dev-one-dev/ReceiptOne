import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/**
 * Privacy policy, Section 2.8 "Connected mailboxes", EN and FR: how long each
 * record made from a scanned mailbox is kept. The numbers are the server's
 * (web portal repository, `functions/src`), and the policy may not say less:
 *
 *   - the copy of a picked email: 7 days (`email/config.ts`
 *     EMAIL_LIMITS.mailboxRawRetentionMs), deleted by a clean-up that runs once
 *     a day (`email/cleanup.ts`), so 7 to 8 days; not kept over 25 MB
 *     (EMAIL_LIMITS.emailBytes);
 *   - its log entry: 7 days once judged not a receipt
 *     (EMAIL_LIMITS.mailboxIgnoredLogMs, `email/mailboxFlow.ts` mailboxExpiry),
 *     90 days for every other result (EMAIL_LIMITS.logRetentionMs);
 *   - the technical record and the scan record: 90 days
 *     (`mailbox/messageIndex.ts` INDEX_RETENTION_MS, `mailbox/scanRun.ts`
 *     RUN_RETENTION_MS);
 *   - the "seen before" record: 25 x 31 = 775 days
 *     (EMAIL_LIMITS.messageClaimRetentionMs);
 *   - a disconnect deletes neither the log entries nor the "seen before"
 *     records (`mailbox/connection.ts` purgeConnection).
 *
 * Section 2 is collapsed on first render, so the source files are read.
 */

/** The source of subsection 2.8, on one line. */
function source28(file: string): string {
  const src = readFileSync(file, "utf8");
  const start = src.indexOf('<SubSection title="2.8 ');
  assert.ok(start >= 0, `${file} has subsection 2.8`);
  return src.slice(start, src.indexOf("</SubSection>", start)).replace(/\s+/g, " ");
}

/** The subsection as a reader sees it: JSX entities and string escapes decoded. */
const readable = (source: string) =>
  source
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\\(['"])/g, "$1");

/** The items of the subsection's bullet list (string literals in either quote, escapes kept out). */
function bullets(source: string): string[] {
  const list = /<BulletList items=\{\[(.*?)\]\} \/>/.exec(source);
  assert.ok(list, "subsection 2.8 has a bullet list");
  return [...list[1].matchAll(/"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/g)].map((m) =>
    readable(m[1] ?? m[2]),
  );
}

const EN_SOURCE = source28("src/routes/privacy.tsx");
const FR_SOURCE = source28("src/routes/fr/privacy.tsx");
const EN = readable(EN_SOURCE);
const FR = readable(FR_SOURCE);

test("privacy 2.8: the picked email's copy is kept 7 days and deleted within 8", () => {
  assert.match(EN, /For 7 days the copy can be read again at your request/);
  assert.match(EN, /it is gone 7 to 8 days after the email was picked/);
  assert.match(EN, /whether or not it turns out to be a receipt/);
  assert.match(EN, /An email larger than 25 MB/);
  assert.match(FR, /Pendant 7 jours, la copie peut être relue à votre demande/);
  assert.match(FR, /elle disparaît donc de 7 à 8 jours après que le courriel a été retenu/);
  assert.match(FR, /qu’il s’avère être un reçu ou non/);
  assert.match(FR, /Un courriel de plus de 25 Mo/);
});

test("privacy 2.8: the log entry names what it holds, 7 days for a non-receipt, up to 90 otherwise", () => {
  for (const part of [
    /sender's name and address/,
    /the subject/,
    /names, types, and sizes of its attachments/,
  ])
    assert.match(EN, part);
  assert.match(EN, /the log entry is deleted 7 days after that decision/);
  assert.match(EN, /the log entry is kept for up to 90 days from the day the email was picked/);
  for (const part of [
    /le nom et l’adresse de l’expéditeur/,
    /l’objet/,
    /les noms, les types et les tailles de ses pièces jointes/,
  ])
    assert.match(FR, part);
  assert.match(FR, /l’entrée de journal est supprimée 7 jours après cette décision/);
  assert.match(
    FR,
    /l’entrée de journal est conservée jusqu’à 90 jours à compter du jour où le courriel a été retenu/,
  );
});

test("privacy 2.8: the technical record and the scan record are kept 90 days", () => {
  assert.equal(EN.split("Kept for 90 days, or until you disconnect the mailbox.").length - 1, 2);
  assert.equal(
    FR.split(/Conservée? 90 jours, ou jusqu’à ce que vous déconnectiez le compte de courriel\./)
      .length - 1,
    2,
  );
});

test('privacy 2.8: the "seen before" record holds fingerprints only and is kept 775 days', () => {
  assert.match(EN, /"seen before" record/);
  assert.match(EN, /It holds no sender, subject, or text: only fingerprints/);
  assert.match(EN, /Kept for 775 days \(about 25 months\)/);
  assert.match(FR, /enregistrement « déjà vu »/);
  assert.match(FR, /Il ne contient ni expéditeur, ni objet, ni texte : seulement des empreintes/);
  assert.match(FR, /Conservé 775 jours \(environ 25 mois\)/);
});

test("privacy 2.8: emails the filters set aside are only counted", () => {
  assert.match(EN, /Emails that the filters set aside are not saved/);
  assert.match(EN, /only count them in the scan's totals/);
  assert.match(FR, /Les courriels que les filtres écartent ne sont pas enregistrés/);
  assert.match(FR, /nous ne faisons que les compter dans les totaux de l’analyse/);
});

test("privacy 2.8: a disconnect does not delete the log entries or the seen-before records", () => {
  assert.match(
    EN,
    /The log entries and the "seen before" records described above are not deleted when you disconnect/,
  );
  assert.match(
    FR,
    /Les entrées de journal et les enregistrements « déjà vu » décrits ci-dessus ne sont pas supprimés à la déconnexion/,
  );
});

test("privacy 2.8: the wording that understated retention is gone", () => {
  assert.doesNotMatch(EN, /up to 7 days/);
  assert.doesNotMatch(EN, /we keep no subject, address, or text/);
  assert.doesNotMatch(EN, /not saved at all/);
  assert.doesNotMatch(FR, /7 jours au plus/);
  assert.doesNotMatch(FR, /nous ne conservons ni objet, ni adresse, ni texte/);
  assert.doesNotMatch(FR, /enregistrés du tout/);
});

test("privacy 2.8: the French list has the same items as the English one", () => {
  const en = bullets(EN_SOURCE);
  const fr = bullets(FR_SOURCE);
  assert.equal(en.length, 8);
  assert.equal(fr.length, en.length);
  // Every number of days, megabytes and months in an item is the same in both languages.
  const numbers = (item: string) => (item.match(/\d+/g) ?? []).join(" ");
  en.forEach((item, i) =>
    assert.equal(numbers(fr[i]), numbers(item), `item ${i + 1} has the same numbers`),
  );
  // The parser reads whole items: the longest ones end where the list says they end.
  assert.match(en[4], /^A "seen before" record.*Kept for 775 days \(about 25 months\)\.$/);
  assert.match(fr[4], /^Un enregistrement « déjà vu ».*Conservé 775 jours \(environ 25 mois\)\.$/);
});
