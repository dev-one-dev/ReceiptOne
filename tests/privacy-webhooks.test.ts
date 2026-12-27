import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/**
 * Privacy policy, EN and FR: what a webhook sends, and where. The facts are
 * the server's (web portal repository, `functions/src/webhooks`):
 *
 *   - `payload.ts`: the receipt's fields (`source`, `source_channel`,
 *     `received_at` and `exports` among them), the account's id and e-mail; the
 *     mailbox's address, the sender and the message id only with
 *     `include_mailbox_fields`, a one-hour file link only with
 *     `include_file_links`;
 *   - documents found in a connected mailbox are sent like any other
 *     (`inbox.entry_created`), so sections 2.8 and 5 must both say it;
 *   - `config.ts` `deliveryRetentionMs`: the delivery log is kept 30 days;
 *     deleting the webhook deletes its key and log (`manage.ts`), and leaves
 *     the counters of `outboundWebhookOwners` (`owners.ts`).
 */

const page = (file: string) => readFileSync(file, "utf8").replace(/\s+/g, " ");
const EN = page("src/routes/privacy.tsx");
const FR = page("src/routes/fr/privacy.tsx");
const between = (text: string, from: string, to: string) =>
  text.slice(text.indexOf(from), text.indexOf(to, text.indexOf(from)));

test("privacy: section 5 says what a webhook sends, in both languages", () => {
  const en = between(EN, ">Webhooks</h3>", "Corporate transactions");
  const fr = between(FR, ">Webhooks</h3>", "Opérations d’entreprise");
  for (const what of [
    /account identifier and email address/,
    /works for 1 hour/,
    /text of an email/,
    /found in a connected mailbox/,
    /sender's address, the message's identifier, and your mailbox's address/,
    /deleted after 30 days/,
    /counters, how many of your webhooks are on.{0,120}until you delete your account/,
    /how and when it was added, and its identifiers and links/,
    /they came from a mailbox and.{0,60}gives the date of the email/,
  ])
    assert.match(en, what);
  for (const what of [
    /identifiant de compte ReceiptOne et votre adresse courriel/,
    /valable 1 heure/,
    /texte d’un courriel/,
    /trouvés dans un compte de courriel connecté/,
    /l’adresse de l’expéditeur, l’identifiant du message et l’adresse de votre compte de courriel/,
    /supprimée après 30 jours/,
    /compteurs, soit le nombre de vos webhooks activés.{0,140}jusqu’à la suppression de votre compte/,
    /la façon dont il a été ajouté et à quel moment, ainsi que ses identifiants et ses liens/,
    /ils viennent d’un compte de courriel et.{0,80}donne la date du courriel/,
  ])
    assert.match(fr, what);
});

test("privacy: the mailbox section says its documents can go to a webhook", () => {
  const en = between(EN, '<SubSection title="2.8', "</SubSection>");
  const fr = between(FR, '<SubSection title="2.8', "</SubSection>");
  assert.match(en, /documents found in your mailbox are among those it can send/);
  assert.match(fr, /documents trouvés dans votre compte de courriel font partie de ceux/);
  // A file link reaches the sender without the sender option (`include_file_links` alone).
  assert.match(en, /linked file also shows that text and its sender/);
  assert.match(fr, /le fichier montre aussi ce texte et son expéditeur/);
});

test("privacy: retention and account deletion name the webhook's log and key", () => {
  assert.match(EN, /"Webhook delivery log", "30 days/);
  assert.match(FR, /"Journal de livraison des webhooks", "30 jours/);
  assert.match(EN, /Your webhooks, their signing keys, and their delivery log/);
  assert.match(FR, /Vos webhooks, leurs clés de signature et leur journal de livraison/);
});
