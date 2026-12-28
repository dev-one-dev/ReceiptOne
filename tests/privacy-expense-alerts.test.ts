import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/**
 * Privacy policy, EN and FR: expense alerts on the phone, by email and through
 * Telegram, and the push token behind the first. The facts are the server's
 * (web portal repository, `functions/src/alerts`) and the mobile app's
 * (`lib/notifications/push_messaging.dart`):
 *
 *   - `pushTokens.ts`: the token is kept with the account's id, "ios" or
 *     "android", the app version and the date, for 270 days after the app was
 *     last opened; signing out online deletes it (`unregisterToken`), and so
 *     does deleting the account (`auth/userDeletionTargets.ts`);
 *   - on iOS the app gets a token at every launch, also signed out; the server
 *     is told of it only for a signed-in account;
 *   - `push.ts`: the text of the alert goes through Firebase Cloud Messaging
 *     and, on iOS, the Apple Push Notification service;
 *   - `deliver.ts`: the same alerts go to a linked Telegram chat and, through
 *     Resend, to the account's email address.
 */

const page = (file: string) => readFileSync(file, "utf8").replace(/\s+/g, " ");
const EN = page("src/routes/privacy.tsx");
const FR = page("src/routes/fr/privacy.tsx");
const between = (text: string, from: string, to: string) => {
  const start = text.indexOf(from);
  assert.ok(start >= 0, `"${from}" is on the page`);
  const end = text.indexOf(to, start);
  assert.ok(end >= 0, `"${to}" follows "${from}"`);
  return text.slice(start, end);
};

test("privacy: section 2.4 names the push token, what is stored with it and why", () => {
  const en = between(EN, 'title="2.4', "</SubSection>");
  const fr = between(FR, 'title="2.4', "</SubSection>");
  for (const what of [
    /A push token, if your version of the mobile app can show expense alerts on your phone/,
    /Firebase Cloud Messaging/,
    /Apple Push Notification service/,
    /each time it opens, on an iPhone or iPad even before you sign in/,
    /While you are signed in, we store it with your account identifier, your platform \(iOS or Android\), the app version, and the date the app last sent it/,
    /only to send expense alerts to your device/,
  ])
    assert.match(en, what);
  for (const what of [
    /Un jeton de notification, si votre version de l’application mobile peut afficher les alertes de dépenses sur votre téléphone/,
    /Firebase Cloud Messaging/,
    /service Apple Push Notification/,
    /à chaque ouverture, même avant que vous vous connectiez sur un iPhone ou un iPad/,
    /Lorsque vous êtes connecté, nous le conservons avec l’identifiant de votre compte, votre plateforme \(iOS ou Android\), la version de l’application et la date à laquelle l’application l’a transmis/,
    /uniquement pour envoyer des alertes de dépenses à votre appareil/,
  ])
    assert.match(fr, what);
});

test("privacy: section 3 says that receipts are checked to send expense alerts", () => {
  assert.match(
    between(EN, 'number="3"', 'number="4"'),
    /To check your receipts for possible duplicates, missing amounts, price increases, and items left waiting, and to send you expense alerts about them/,
  );
  assert.match(
    between(FR, 'number="3"', 'number="4"'),
    /Vérifier vos reçus pour y repérer les doublons possibles, les montants manquants, les hausses de prix et les éléments en attente, et vous envoyer des alertes de dépenses à leur sujet/,
  );
});

test("privacy: section 5 names every service that carries an expense alert", () => {
  const en = between(EN, 'headers={["Provider"', "/>");
  const fr = between(FR, 'headers={["Fournisseur"', "/>");
  const row = (table: string, provider: string) => between(table, `"${provider}`, "], [");

  const firebase = row(en, "Google Cloud / Firebase");
  assert.match(firebase, /Cloud Functions, Cloud Messaging, Remote Config/);
  assert.match(
    firebase,
    /push tokens and the expense alerts sent to your phone \(their text can name the merchant and the amounts\)/,
  );
  assert.match(
    row(en, "Apple Push Notification service"),
    /push token of your iPhone or iPad and the expense alerts sent to it: their text, which can name the merchant and the amounts/,
  );
  assert.match(row(en, "Telegram"), /expense alerts/);
  assert.match(row(en, "Resend"), /expense alerts/);

  const firebaseFr = row(fr, "Google Cloud / Firebase");
  assert.match(firebaseFr, /Cloud Functions, Cloud Messaging, Remote Config/);
  assert.match(
    firebaseFr,
    /jetons de notification et alertes de dépenses envoyées à votre téléphone \(leur texte peut nommer le commerçant et les montants\)/,
  );
  assert.match(
    row(fr, "Service Apple Push Notification"),
    /jeton de notification de votre iPhone ou iPad et les alertes de dépenses qui lui sont envoyées : leur texte, qui peut nommer le commerçant et les montants/,
  );
  assert.match(row(fr, "Telegram"), /alertes de dépenses/);
  assert.match(row(fr, "Resend"), /alertes de dépenses/);
});

test("privacy: Cloud Messaging has no region of its own, unlike the rest of the Firebase row", () => {
  assert.match(
    EN,
    /Cloud Messaging: Google's global infrastructure, which may be in other countries/,
  );
  assert.match(
    FR,
    /Cloud Messaging : infrastructure mondiale de Google, possiblement dans d’autres pays/,
  );
});

test("privacy: retention says how long the push token and the alerts are kept", () => {
  assert.match(
    EN,
    /"Push token of the mobile app", "Until you sign out of the app on that device while it is online, or your account is deleted; otherwise, 270 days after you last opened the app"/,
  );
  assert.match(
    FR,
    /"Jeton de notification de l’application mobile", "Jusqu’à ce que vous vous déconnectiez de l’application sur cet appareil pendant qu’il est en ligne ou que votre compte soit supprimé; sinon, 270 jours après la dernière ouverture de l’application"/,
  );
  // `raise.ts`: ALERT_KEEP_DAYS and EVENT_KEEP_DAYS; the notice (`bell.ts`) has no TTL. A deleted receipt empties its
  // alerts, open or closed, and takes the notice and the price increase with it (`receiptDeleted.ts`).
  assert.match(
    EN,
    /"Expense alerts", "Up to 400 days for the alert; its notice .{0,80}stays until your account is deleted, .{0,40}When you delete a receipt the alert is about, the merchant, the amount, and the date are removed from the alert, and its notice is deleted"/,
  );
  assert.match(
    EN,
    /"Price increases found in your recurring payments", "Up to 800 days, or until you delete a receipt that shows the increase or your account is deleted"/,
  );
  assert.match(
    FR,
    /"Alertes de dépenses", "Jusqu’à 400 jours pour l’alerte; son avis .{0,90}jusqu’à ce que votre compte soit supprimé, .{0,40}Lorsque vous supprimez un reçu visé par l’alerte, le commerçant, le montant et la date sont retirés de l’alerte, et son avis est supprimé"/,
  );
  assert.match(
    FR,
    /"Hausses de prix repérées dans vos paiements récurrents", "Jusqu’à 800 jours, ou jusqu’à ce que vous supprimiez un reçu qui montre la hausse ou que votre compte soit supprimé"/,
  );
});

test("privacy: section 2.8 says an alert about a mailbox receipt leaves with no merchant, amount or date", () => {
  // `texts.ts` WITHOUT_VALUES, for alerts with `from_mailbox`: Google's Limited Use rules.
  assert.match(
    between(EN, 'title="2.8', "</SubSection>"),
    /says only what kind of alert it is, without the merchant, the amount, or the date/,
  );
  assert.match(
    between(FR, 'title="2.8', "</SubSection>"),
    /indique seulement de quel type d’alerte il s’agit, sans le commerçant, le montant ni la date/,
  );
});

test("privacy: the reader learns how to stop the alerts", () => {
  // The device permission does not stop them: `channelsOf` in `deliver.ts` looks at the account's switches.
  assert.match(
    between(EN, 'title="2.5', "</SubSection>"),
    /turn off notifications on your phone in the expense alert settings, in the mobile app or the web app/,
  );
  assert.match(
    between(FR, 'title="2.5', "</SubSection>"),
    /désactivez les notifications sur votre téléphone dans les réglages des alertes de dépenses, dans l’application mobile ou l’application Web/,
  );
  assert.match(
    between(EN, 'title="9.3', "</SubSection>"),
    /Turning off expense alerts on your phone, by email, or through Telegram/,
  );
  assert.match(
    between(FR, 'title="9.3', "</SubSection>"),
    /En désactivant les alertes de dépenses sur votre téléphone, par courriel ou par Telegram/,
  );
});
