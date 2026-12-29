import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/**
 * Privacy policy, EN and FR: card payments made with a phone or a watch
 * (section 2.9). Google Play's User Data policy asks the policy to say what
 * notification access collects, why, and who receives it. The facts are the
 * mobile app's (`android/.../wallet`, `ios/Runner/WalletPaymentIntent.swift`,
 * `lib/wallet`) and the servers' (web portal, `functions/src/webhooks`):
 *
 *   - `WalletFilter.kt`: four packages, checked before any content is read;
 *     then any text with a number written like an amount with cents that is
 *     not a refund or a reward, so not only card payments. Do not promise a
 *     stricter filter;
 *   - `PaymentNotificationListener.kt`: title and text are read; on connect
 *     also the notifications still showing from the last 30 minutes;
 *   - a listener belongs to the app on the phone, not to an account, and
 *     Android runs it with the app closed;
 *   - iPhone: an App Intent run by the user's own Shortcuts automation gets
 *     merchant, amount and card. No notification or Apple Wallet access;
 *   - `wallet_rules.dart` walletEntryData: what the queue entry holds, the
 *     card's label, its last 4 digits and the notification's text included.
 *     Saving it (`inbox_actions.dart` _addApprove) deletes the entry; nothing
 *     else does with time;
 *   - `fanout.ts` handleInboxWritten: a webhook gets the entry's receipt
 *     fields, never the card or the text. No AI code reads the entry.
 */

const page = (file: string) =>
  readFileSync(file, "utf8")
    .replace(/&nbsp;|\\u00a0/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ");
const EN = page("src/routes/privacy.tsx");
const FR = page("src/routes/fr/privacy.tsx");
const between = (text: string, from: string, to: string) => {
  const start = text.indexOf(from);
  assert.ok(start >= 0, `"${from}" is on the page`);
  const end = text.indexOf(to, start);
  assert.ok(end >= 0, `"${to}" follows "${from}"`);
  return text.slice(start, end);
};
const subsection = (text: string, id: string) =>
  between(text, `<SubSection title="${id} `, "</SubSection>");
const section = (text: string, number: string) =>
  between(text, `<Section number="${number}"`, "</Section>");
const matchAll = (text: string, statements: RegExp[]) => {
  for (const statement of statements) assert.match(text, statement);
};

test("privacy 2.9: optional, and which notifications are read, kept and ignored", () => {
  matchAll(subsection(EN, "2.9"), [
    /optional, and nothing is collected until you turn it on/,
    /"Notification access" permission/,
    /explains what it reads and asks you to accept/,
    /Android gives this access for the notifications of all your apps/,
    /only those of Google Wallet, Google Play services \(.*?\), Samsung Wallet, and the Samsung Wallet plug-in for Galaxy watches/,
    /ignores the notifications of all other apps/,
    /works also when it is closed/,
    /also covers any other ReceiptOne account that signs in there/,
    /only if its text contains a number written like an amount with cents \(such as 12\.50\) and does not look like a refund or a reward/,
    /Another notification from these apps that contains such a number, not only a card payment, can therefore be saved too/,
    /last 30 minutes and still showing/,
  ]);
  matchAll(subsection(FR, "2.9"), [
    /facultative, et rien n’est recueilli tant que vous ne l’activez pas/,
    /autorisation « Accès aux notifications » d’Android/,
    /explique d’abord ce qu’elle lit et vous demande d’accepter/,
    /Android donne cet accès pour les notifications de toutes vos applications/,
    /que celles de Google Wallet, des services Google Play \(.*?\), de Samsung Wallet et du module Samsung Wallet pour les montres Galaxy/,
    /ignore les notifications de toutes les autres applications/,
    /agit ensuite même lorsque l’application est fermée/,
    /aussi à tout autre compte ReceiptOne qui s’y connecte/,
    /que si son texte contient un nombre écrit comme un montant avec des cents \(par exemple, 12,50\) et ne ressemble pas à un remboursement ou à une récompense/,
    /Une autre notification de ces applications qui contient un tel nombre, et pas seulement un paiement par carte, peut donc aussi être enregistrée/,
    /30 dernières minutes et qui sont encore affichées/,
  ]);
});

test("privacy 2.9: the iPhone reads no notifications, the user's automation passes three values", () => {
  matchAll(subsection(EN, "2.9"), [
    /does not read your notifications and has no access to Apple Pay or Apple Wallet/,
    /Shortcuts app\. If you create it, it passes to ReceiptOne the merchant, the amount, and the card's name/,
  ]);
  matchAll(subsection(FR, "2.9"), [
    /ne lit pas vos notifications et n’a accès ni à Apple Pay ni à l’app Portefeuille d’Apple/,
    /Raccourcis d’Apple\. Si vous la créez, elle transmet à ReceiptOne le commerçant, le montant et le nom de la carte/,
  ]);
});

test("privacy 2.9: lists every saved field, the last four digits and the text included", () => {
  matchAll(subsection(EN, "2.9"), [
    /merchant's name, the amount, the currency, and the date and time/,
    /name and last four digits, as your wallet app shows them/,
    /On Android, the title and text of the notification/,
    /do not ask for your full card number, its expiry date or security code, your PIN/,
  ]);
  matchAll(subsection(FR, "2.9"), [
    /nom du commerçant, le montant, la devise, ainsi que la date et l’heure/,
    /nom de la carte et ses quatre derniers chiffres, tels que votre application de portefeuille les affiche/,
    /Sur Android, le titre et le texte de la notification/,
    /ne demandons ni le numéro complet de votre carte, ni sa date d’expiration ou son code de sécurité, ni votre NIP/,
  ]);
});

test("privacy 2.9: why, who receives it, how long, and how to turn it off and delete it", () => {
  matchAll(subsection(EN, "2.9"), [
    /to prepare a receipt from the payment/,
    /do not sell this information or use it for advertising/,
    /stored with Google Cloud \/ Firebase, .*? and is not sent to AI services/,
    /webhook .*? merchant, amount, currency, and date, with the other details listed under "Webhooks" in Section 5 .*?, but not the card's name or last four digits, the name of the wallet, or the notification's text/,
    /included in the phone's own backup/,
    /trial or subscription has ended, the app goes on keeping new payments on your phone \(at most the 200 most recent\)/,
    /delivery log for 30 days/,
    /with no time limit, until you save it or delete it/,
    /Profile → Phone & watch payments → Turn off in the app, which opens the Android settings/,
    /delete the automation in the Shortcuts app/,
    /those already on your phone or in your review queue stay in the queue until you save or delete them/,
  ]);
  matchAll(subsection(FR, "2.9"), [
    /pour préparer un reçu à partir du paiement/,
    /ne vendons pas ces renseignements et ne les utilisons pas à des fins publicitaires/,
    /auprès de Google Cloud \/ Firebase, .*? et n’est pas envoyé à des services d’IA/,
    /webhook .*? le commerçant, le montant, la devise et la date du paiement, avec les autres renseignements énumérés sous « Webhooks » à la section 5 .*?, mais ni le nom ni les quatre derniers chiffres de la carte, ni le nom du portefeuille, ni le texte de la notification/,
    /inclus dans la sauvegarde du téléphone/,
    /essai ou votre abonnement a pris fin, l’application continue de garder les nouveaux paiements sur votre téléphone \(au plus les 200 plus récents\)/,
    /30 jours dans son journal de livraison/,
    /désactivez-y l’accès de ReceiptOne aux notifications/,
    /sans limite de temps, jusqu’à ce que vous l’enregistriez ou le supprimiez/,
    /Profil → Paiements par téléphone et montre → Désactiver dans l’application, ce qui ouvre les paramètres d’Android/,
    /supprimez l’automatisation dans l’app Raccourcis/,
    /déjà sur votre téléphone ou dans votre file de vérification restent dans la file jusqu’à ce que vous les enregistriez ou les supprimiez/,
  ]);
});

test("privacy: the sections that list data, permissions, purposes and recipients name the payments", () => {
  matchAll(EN, [/card payments made with your phone or watch if you turn that on/]);
  matchAll(FR, [
    /paiements par carte faits avec votre téléphone ou votre montre si vous activez cette fonction/,
  ]);
  for (const id of ["2.2", "2.3", "2.5", "9.2", "9.3"]) {
    assert.match(subsection(EN, id), /Section 2\.9/, `EN ${id}`);
    assert.match(subsection(FR, id), /section 2\.9/, `FR ${id}`);
  }
  for (const number of ["3", "5", "7"]) {
    assert.match(section(EN, number), /Section 2\.9/, `EN ${number}`);
    assert.match(section(FR, number), /section 2\.9/, `FR ${number}`);
  }
  assert.match(subsection(EN, "2.5"), /"Notification access \(Android only, optional\)"/);
  assert.match(
    subsection(FR, "2.5"),
    /"Accès aux notifications \(Android seulement, facultatif\)"/,
  );
  assert.match(subsection(EN, "2.7"), /card payments added from your phone or watch/);
  assert.match(subsection(FR, "2.7"), /paiements par carte ajoutés à partir de votre téléphone/);
  assert.match(subsection(EN, "8.5"), /the receipts and card payments waiting for review/);
  assert.match(subsection(FR, "8.5"), /les reçus et les paiements par carte en attente/);
});

test("privacy: no sentence says that card details are never seen", () => {
  // Section 5 means the card that pays for the subscription, in the stores.
  assert.doesNotMatch(EN, /We never see your card details/);
  assert.doesNotMatch(FR, /Nous ne voyons jamais les renseignements de votre carte/);
  // A payment made with that same card is saved with its last four digits.
  assert.doesNotMatch(EN, /We never see the/);
  assert.doesNotMatch(FR, /Nous ne voyons jamais/);
  assert.match(section(EN, "5"), /do not give us the details of the card you use to pay for your/);
  assert.match(
    section(FR, "5"),
    /ne nous communiquent pas les renseignements de la carte avec laquelle vous payez votre abonnement/,
  );
});

test("privacy 5: a new merchant's name goes to the list all accounts share", () => {
  // initialize_receipt_merchant.js createMerchant; firestore.rules merchants.
  assert.match(section(EN, "5"), /added to a merchant list shared by all ReceiptOne accounts/);
  assert.match(section(FR, "5"), /liste de commerçants commune à tous les comptes ReceiptOne/);
});
