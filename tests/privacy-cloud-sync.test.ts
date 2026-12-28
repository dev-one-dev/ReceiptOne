import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/**
 * Privacy policy, EN and FR: Cloud sync, the copies of receipt files in the
 * user's own Google Drive or Dropbox. The facts are the server's (web portal
 * repository, `functions/src/cloudSync`, docs/mobile-sync/W18_cloud_sync.md):
 *
 *   - `oauthGoogle.ts` asks for `drive.file` only; `oauthDropbox.ts` for the
 *     whole Dropbox, without the right to read what is in a file;
 *   - `naming.ts`: a copy's name has the receipt's date, merchant, amount,
 *     currency and a short reference;
 *   - `connection.ts` `purgeConnection`: a disconnect deletes the connection,
 *     its keys and the records of its copies; nothing deletes a copy.
 *
 * Google's Drive API terms do not allow an app to use Drive for backups, so
 * this feature is never called one.
 */

const page = (file: string) => readFileSync(file, "utf8").replace(/\s+/g, " ");
const EN = page("src/routes/privacy.tsx");
const FR = page("src/routes/fr/privacy.tsx");
const between = (text: string, from: string, to: string) => {
  const start = text.indexOf(from);
  assert.ok(start >= 0, `"${from}" is on the page`);
  return text.slice(start, text.indexOf(to, start));
};

const SECTION_EN = between(EN, "> Cloud sync (Google Drive and Dropbox) </h3>", ">Webhooks</h3>");
const SECTION_FR = between(
  FR,
  "> Synchronisation infonuagique (Google Drive et Dropbox) </h3>",
  ">Webhooks</h3>",
);

test("privacy: section 5 lists Google Drive and Dropbox with what each permission covers", () => {
  const drive = between(EN, '"Google Drive (Google LLC)', "Copying your receipt files");
  assert.match(drive, /date, merchant, amount, currency, and a short reference/);
  assert.match(drive, /only the files and folders that ReceiptOne creates or that you choose/);
  const dropbox = between(EN, '"Dropbox (Dropbox, Inc.)', "Copying your receipt files");
  assert.match(dropbox, /covers your whole Dropbox/);
  assert.match(dropbox, /but not open what is in them/);

  const driveFr = between(FR, '"Google Drive (Google LLC)', "Copie des fichiers de vos reçus");
  assert.match(driveFr, /la date, le commerçant, le montant et la devise/);
  assert.match(driveFr, /uniquement les fichiers et les dossiers que ReceiptOne crée/);
  const dropboxFr = between(FR, '"Dropbox (Dropbox, Inc.)', "Copie des fichiers de vos reçus");
  assert.match(dropboxFr, /l’ensemble de votre Dropbox/);
  assert.match(dropboxFr, /mais pas d’en ouvrir le contenu/);
});

test("privacy: the Cloud sync part says what is kept, and that the copies stay", () => {
  assert.match(SECTION_EN, /Nothing is copied until you choose the folder/);
  assert.match(SECTION_EN, /ReceiptOne does not delete the copies/);
  assert.match(SECTION_EN, /encrypted access keys.{0,120}deleted when you disconnect/);
  assert.match(SECTION_FR, /Rien n’est copié tant que vous n’avez pas choisi le dossier/);
  assert.match(SECTION_FR, /ReceiptOne ne supprime pas les copies/);
  assert.match(SECTION_FR, /clés d’accès chiffrées.{0,160}supprimé lorsque vous déconnectez/);
});

test("privacy: Google Drive data follows the Limited Use requirements", () => {
  assert.match(SECTION_EN, /Google Drive included.*Limited Use requirements/);
  assert.match(SECTION_FR, /y compris de Google Drive.*exigences d’utilisation limitée/);
  for (const text of [SECTION_EN, SECTION_FR])
    assert.ok(text.includes("https://developers.google.com/terms/api-services-user-data-policy"));
});

test("privacy: the mailbox section says its receipts can be copied to the cloud folder", () => {
  const en = between(EN, '<SubSection title="2.8', "</SubSection>");
  const fr = between(FR, '<SubSection title="2.8', "</SubSection>");
  assert.match(en, /receipts found in your mailbox are among those copied to your folder/);
  assert.match(fr, /font partie de ceux qui sont copiés dans votre dossier/);
});

test("privacy: Cloud sync is never called a backup", () => {
  assert.doesNotMatch(SECTION_EN, /back-?ups?\b/i);
  assert.doesNotMatch(SECTION_FR, /sauvegarde/i);
});
