import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/**
 * Privacy policy, EN and FR: what goes to the AI, and to whom. The facts are
 * the servers' (web portal repository, `functions/src`; mobile repository,
 * `firebase/custom_cloud_functions`), and the policy may not say less:
 *
 *   - every live function runs with AI_PROVIDER=vertex (`ai/provider.ts`): a
 *     param, with no automatic fallback. OpenAI receives nothing; if the param
 *     is ever changed, name the new provider here before the deploy;
 *   - a scan sends the file, its text and the category names, the user's own
 *     included (`ai/receiptScan/engine.ts`, `profile.ts`). The same engine
 *     reads the web app, e-mail and Telegram, with Cloud Vision for the text
 *     (`ai/receiptScan/ocrText.ts`);
 *   - the assistant gets the question and the earlier turns, whose answers
 *     carry figures, never the records themselves (`ai/assistantTurn.ts`);
 *   - a support request sends its subject, category and message
 *     (`src/lib/supportTopics.ts` topicTicketText);
 *   - a merchant not in the catalogue sends its name and the country
 *     (`merchant_id_add.js` askGemini);
 *   - the mobile app asks first from 1.0.3 (`lib/ai_consent/`), and its
 *     consent sheet links to this page.
 */

const PAGES = { en: "src/routes/privacy.tsx", fr: "src/routes/fr/privacy.tsx" } as const;
const source = (file: string) => readFileSync(file, "utf8").replace(/\s+/g, " ");
const EN = source(PAGES.en);
const FR = source(PAGES.fr);

/** The provider table's row that starts with `name`: information, purpose, place. */
function row(page: string, name: string): string[] {
  const start = page.indexOf(`[ "${name}`);
  assert.ok(start >= 0, `a row for ${name}`);
  const cells = page.slice(start, page.indexOf("], [", start));
  return [...cells.matchAll(/"((?:[^"\\]|\\.)*)"/g)].slice(1).map((m) => m[1]);
}

/** Section 4 of a page, on one line. */
function section4(page: string): string {
  const start = page.indexOf('<Section number="4"');
  return page.slice(start, page.indexOf("</Section>", start));
}

test("privacy: OpenAI is not named as a provider, it receives nothing", () => {
  assert.doesNotMatch(EN, /OpenAI/i);
  assert.doesNotMatch(FR, /OpenAI/i);
});

test("privacy: the Gemini row lists everything the servers send, in English", () => {
  const [information, purpose] = row(EN, "Google Vertex AI");
  for (const what of [
    /receipt images and PDFs/i,
    /names of your own categories/,
    /emails that reach your ReceiptOne receipt address/,
    /mailbox you connected/,
    /PDF bank statements/,
    /your questions and its earlier answers/,
    /subject, category, and message of your support requests/,
    /name of a merchant that is new to ReceiptOne, with your country/,
  ])
    assert.match(information, what);
  for (const why of [
    /AI assistant/,
    /sorting support requests by topic/,
    /merchant's category and website/,
  ])
    assert.match(purpose, why);
});

test("privacy: the Gemini row lists everything the servers send, in French", () => {
  const [information, purpose] = row(FR, "Google Vertex AI");
  for (const what of [
    /images et PDF de reçus/i,
    /noms de vos propres catégories/,
    /courriels reçus à votre adresse de reçus ReceiptOne/,
    /compte de courriel que vous avez connecté/,
    /relevés bancaires PDF/,
    /vos questions et ses réponses précédentes/,
    /objet, la catégorie et le message de vos demandes de soutien/,
    /nom d’un commerçant encore inconnu de ReceiptOne, avec votre pays/,
  ])
    assert.match(information, what);
  for (const why of [
    /assistant IA/,
    /classement des demandes de soutien par sujet/,
    /catégorie et du site Web d’un commerçant/,
  ])
    assert.match(purpose, why);
});

test("privacy: Cloud Vision reads receipts from every channel, not only the mobile app", () => {
  const [en] = row(EN, "Google Cloud Vision API");
  for (const channel of [/mobile/, /web/, /email/, /Telegram/]) assert.match(en, channel);
  const [fr] = row(FR, "Google Cloud Vision API");
  for (const channel of [/mobile/, /Web/, /courriel/, /Telegram/]) assert.match(fr, channel);
});

test("privacy 4: names Google's AI, and how to give and withdraw the permission in the app", () => {
  const en = section4(EN);
  for (const statement of [
    /<strong>Who does the AI processing:<\/strong> Google, on our behalf/,
    /starting with version 1\.0\.3, the ReceiptOne mobile app asks for your permission before it first sends a receipt/,
    /You can withdraw it at any time in the app&apos;s Settings, under &quot;AI receipt reading&quot;: the app then stops sending/,
    /the web application is not affected by this setting/,
    /Regardless of this setting, Google&apos;s AI services receive the name of a merchant that is new to ReceiptOne, .* and your support requests/,
  ])
    assert.match(en, statement);
  assert.match(
    EN,
    /From version 1\.0\.3, the mobile app asks for your permission before it sends a receipt/,
  );
  const fr = section4(FR);
  for (const statement of [
    /<strong>Qui effectue le traitement par l’IA :<\/strong> Google, pour notre compte/,
    /à partir de la version 1\.0\.3, l’application mobile ReceiptOne vous demande votre autorisation avant d’envoyer un premier reçu/,
    /Vous pouvez la retirer en tout temps dans les Paramètres de l’application, sous « Lecture des reçus par l’IA » : l’application cesse alors d’envoyer/,
    /ce réglage ne touche pas l’application Web/,
    /Quel que soit ce réglage, les services d’IA de Google reçoivent le nom d’un commerçant encore inconnu de ReceiptOne, .* vos demandes de soutien/,
  ])
    assert.match(fr, statement);
  assert.match(
    FR,
    /À partir de la version 1\.0\.3, l’application mobile vous demande votre autorisation avant d’envoyer un reçu/,
  );
});

test("privacy 5: both Google AI rows say the processing may happen outside Canada", () => {
  for (const name of ["Google Vertex AI", "Google Cloud Vision API"]) {
    assert.match(row(EN, name)[2], /global endpoint.*any Google region.*outside Canada/);
    assert.match(
      row(FR, name)[2],
      /Point de terminaison mondial.*n’importe quelle région Google.*l’extérieur du Canada/,
    );
  }
});

test("privacy 9.3: the switch in the app is one of the ways to withdraw consent", () => {
  assert.match(EN, /Turning off "AI receipt reading" in the Settings of the mobile app/);
  assert.match(
    FR,
    /En désactivant « Lecture des reçus par l’IA » dans les Paramètres de l’application mobile/,
  );
});

// App Store guideline 5.1.1(i) asks the policy to confirm it; the owner agreed to the promise on 2026-12-26.
test("privacy 5: every service provider must give the same or equal protection", () => {
  assert.match(
    EN,
    /We require these service providers to give your personal information the same or equal protection as stated in this Privacy Policy\./,
  );
  assert.match(
    FR,
    /Nous exigeons que ces fournisseurs accordent à vos renseignements personnels une protection identique ou équivalente à celle que prévoit la présente politique de confidentialité\./,
  );
});
