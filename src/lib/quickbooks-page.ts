import type { Lang } from "@/lib/locales";
import {
  integrationCtaHref,
  type IntegrationBlock,
  type IntegrationCopy,
  type IntegrationSection,
} from "@/lib/integration-page";
import { TRIAL_DAYS } from "@/lib/pricing";

/**
 * /ca/integrations/quickbooks and /fr/integrations/quickbooks.
 *
 * Every statement is in the web portal (read-only reference, checked
 * 2026-12-21): functions/src/integrations.ts, functions/src/quickbooks/*
 * (connection.ts defaultSettings: auto_sync off, tax_mode "auto",
 * export_as "expense", bill_paid on, journal_for_recoverable_tax off),
 * docs/QUICKBOOKS.md (Q13 CAD/USD only, Q14 trial or subscription, Q18-Q24
 * bills, journal entries, tax split, vendor import, webhook + CDC for
 * vendors and accounts, category import; tax codes at connect, on Refresh
 * lists and weekly) and the portal's quickbooksPage.{en,fr}.json, whose
 * labels and French terms are used here. One way only: QuickBooks
 * transactions are never imported. Plaid and Wealthsimple are not live and
 * are not named.
 */

/** Content date: WebPage dateModified and the sitemap lastmod. */
export const QBO_UPDATED = "2026-12-29";

export const QBO_PATHS: Record<Lang, string> = {
  en: "/ca/integrations/quickbooks",
  fr: "/fr/integrations/quickbooks",
};

export const QBO_SEO: Record<Lang, { title: string; description: string }> = {
  en: {
    title: "Receipt Scanner for QuickBooks Online, Canada | ReceiptOne",
    description: `Scan a receipt and ReceiptOne books it in QuickBooks Online as an expense or bill, photo attached, GST/HST/QST on the right tax code. ${TRIAL_DAYS} days free.`,
  },
  fr: {
    title: "Numériseur de reçus pour QuickBooks Online | ReceiptOne",
    description: `Numérisez un reçu et ReceiptOne l'inscrit dans QuickBooks Online (dépense ou facture à payer), photo jointe, TPS/TVH/TVQ au bon code. ${TRIAL_DAYS} jours gratuits.`,
  },
};

export function qboCtaHref(lang: Lang): string {
  return integrationCtaHref("quickbooks", lang);
}

export type QboBlock = IntegrationBlock;
export type QboSection = IntegrationSection;
export type QboCopy = IntegrationCopy;

const EN: QboCopy = {
  breadcrumb: {
    home: "ReceiptOne Canada",
    homePath: "/ca",
    parent: { label: "Integrations", path: "/ca/integrations" },
    current: "QuickBooks Online",
  },
  eyebrow: "QuickBooks Online integration",
  h1: "Send receipts to QuickBooks Online, with GST/HST in place",
  lead: "ReceiptOne is a receipt scanner for QuickBooks Online, built for Canadian sales tax. You photograph or upload a receipt, ReceiptOne reads the merchant, date, total and tax lines, and the receipt goes to your QuickBooks company with the image or PDF attached. Receipts go one way, from ReceiptOne to QuickBooks.",
  sections: [
    {
      id: "what-happens",
      h2: "What each receipt becomes in QuickBooks",
      blocks: [
        {
          type: "p",
          text: "In the integration's settings you choose what each receipt becomes. The choice applies to receipts not sent yet; a receipt already in QuickBooks keeps its document type.",
        },
        {
          type: "ul",
          items: [
            "Expense (the default): a paid expense from the card or cash account you chose.",
            "Bill: a bill to the merchant's vendor, on the Accounts Payable account you choose. \"Mark bills as paid\" is on by default, so each bill is paid at once from the receipt's card or cash account. Turn it off and bills stay open in Accounts Payable. A receipt without a vendor goes as an expense.",
            "Journal entry for receipts with recoverable tax (off by default): a receipt with GST, HST or QST goes as a journal entry that books the exact input tax credit. Other receipts go as an expense or a bill, as chosen above.",
          ],
        },
        {
          type: "p",
          text: "Every document carries the receipt image or PDF as an attachment, so the proof sits next to the entry in your books. You choose once where receipts are booked: the account card payments are paid from, the account cash payments are paid from (optional; without it a receipt paid in cash is not sent) and a default expense account. Each receipt category can have its own QuickBooks account; a category without one uses the default.",
        },
      ],
    },
    {
      id: "sales-tax",
      h2: "GST/HST, QST and PST",
      blocks: [
        {
          type: "p",
          text: 'With "Record sales tax with QuickBooks tax codes" on, which is the default, the recoverable tax on a receipt goes under the matching QuickBooks tax code, so it shows in your sales tax reports. Recoverable tax means GST, HST and QST. PST is booked as part of the cost, because it is not claimed back as an input tax credit. A receipt from British Columbia with GST and PST uses the GST code, with the PST in the expense amount.',
        },
        {
          type: "p",
          text: "On a meals and entertainment receipt, only the share of GST/HST your return can claim is booked as tax; the rest is part of the cost. If no QuickBooks tax code matches a receipt's tax, the total is booked as one amount and the receipt is flagged for you to check. With the setting off, every total is booked as one amount.",
        },
      ],
    },
    {
      id: "what-comes-back",
      h2: "What comes back into ReceiptOne",
      blocks: [
        {
          type: "p",
          text: "ReceiptOne reads your company's lists so that you pick from your own books instead of typing names:",
        },
        {
          type: "ul",
          items: [
            "Accounts: your chart of accounts, for the payment, expense and Accounts Payable choices. You can also add QuickBooks expense accounts as ReceiptOne categories, each already linked to its account.",
            "Vendors: imported when you connect and when you refresh the lists. A merchant is matched to a vendor by name, or you point a merchant at an existing vendor yourself.",
            "Tax codes: read when you connect, when you refresh the lists, and again every week.",
          ],
        },
        {
          type: "p",
          text: "When a vendor or an account changes in QuickBooks, Intuit notifies ReceiptOne and the lists update by themselves within about 15 minutes. You can also refresh them at any time. QuickBooks transactions are not imported: your expenses, invoices and bank transactions in QuickBooks are not read into ReceiptOne.",
        },
      ],
    },
    {
      id: "sending",
      h2: "Sending receipts, by hand or automatically",
      blocks: [
        {
          type: "p",
          text: "To send receipts to QuickBooks yourself, pick them from the list on the integration page, by year, or open a receipt and choose Send to QuickBooks. Each receipt shows its state: In QuickBooks, Changed since sent, or Not accepted with the reason.",
        },
        {
          type: "p",
          text: "Automatic sending is off until you turn it on. In the settings it is called Automatic sync. Once it is on, new and changed receipts are sent within about 15 minutes. Receipts from before you turned it on are sent from the list.",
        },
        {
          type: "p",
          text: "Editing a receipt that is already in QuickBooks updates the same entry, never a second copy. Deleting a receipt in ReceiptOne does not delete it in QuickBooks: your books are not changed because a receipt was removed. If you disconnect, receipts stop going out and the expenses and bills already in QuickBooks stay there.",
        },
      ],
    },
    {
      id: "setup",
      h2: "How to connect QuickBooks Online",
      blocks: [
        {
          type: "ol",
          items: [
            "Sign in to the ReceiptOne web app and open Integrations.",
            "Choose Connect to QuickBooks and sign in to your Intuit account.",
            "Pick the QuickBooks company and allow access. ReceiptOne then reads the company's accounts, tax codes and vendors.",
            "Choose the card payment account, the cash payment account if you want cash receipts sent, and the default expense account. Link categories to their own accounts if you like, and choose Expense or Bill.",
            "Send your receipts from the list, or turn on automatic sending.",
          ],
        },
      ],
    },
    {
      id: "limits",
      h2: "Limits to know before you connect",
      blocks: [
        {
          type: "ul",
          items: [
            "The QuickBooks company's home currency must be CAD or USD. A company in another currency cannot be connected.",
            "Business receipts only: personal receipts are never sent.",
            "Connecting and sending need an active ReceiptOne trial or subscription. Disconnecting always works.",
            "A receipt dated in a period you closed in QuickBooks is not accepted, and a receipt file over 20 MB is sent without its attachment.",
          ],
        },
      ],
    },
  ],
  faq: {
    eyebrow: "FAQ",
    h2: "QuickBooks Online questions",
    items: [
      {
        q: "Does ReceiptOne work with QuickBooks Online in Canada?",
        a: "Yes. Connect under Integrations in the ReceiptOne web app. Each receipt goes to your QuickBooks Online company as an expense or a bill, or as a journal entry when it has recoverable tax and you turned that option on, always with the receipt image or PDF attached. The company's home currency must be CAD or USD.",
      },
      {
        q: "Is GST/HST kept when receipts go to QuickBooks Online?",
        a: "Yes. Recoverable GST, HST and QST go on the matching QuickBooks tax code, and PST is booked as part of the cost. If no tax code matches, the total is booked as one amount and the receipt is flagged.",
      },
      {
        q: "Can receipts be sent to QuickBooks automatically?",
        a: "Yes, once you turn on automatic sending; it is off until you do. New and changed receipts are then sent within about 15 minutes. Editing a sent receipt updates the same entry in QuickBooks; deleting a receipt in ReceiptOne does not delete it from your books.",
      },
      {
        q: "Does ReceiptOne import my QuickBooks transactions?",
        a: "No. ReceiptOne reads your accounts, vendors and tax codes so you can choose where receipts are booked, but it does not import QuickBooks expenses, invoices or bank transactions.",
      },
      {
        q: "Do I need a paid plan to use the QuickBooks integration?",
        a: `Connecting and sending need an active trial or subscription. Every plan includes the integration, and the ${TRIAL_DAYS}-day free trial does too.`,
      },
    ],
  },
  related: {
    label: "More from ReceiptOne",
    links: [
      { href: "/ca/integrations/xero", label: "Xero integration" },
      { href: "/ca/integrations/freshbooks", label: "FreshBooks integration" },
      { href: "/ca/integrations", label: "All ReceiptOne integrations" },
      { href: "/ca#pricing", label: "ReceiptOne plans and prices" },
      { href: "/faq#faq-accounting-software", label: "Accounting integrations in the Help Center" },
      {
        href: "/articles/quickbooks-vs-receiptone-canada",
        label: "QuickBooks vs ReceiptOne for Canadian freelancers",
      },
    ],
  },
  cta: {
    h2: "Start sending receipts to QuickBooks Online",
    body: `Try ReceiptOne free for ${TRIAL_DAYS} days, connect your QuickBooks company and send your first receipts.`,
    button: `Start your ${TRIAL_DAYS}-day free trial`,
  },
};

const FR: QboCopy = {
  breadcrumb: {
    home: "ReceiptOne Canada",
    homePath: "/fr",
    parent: { label: "Intégrations", path: "/fr/integrations" },
    current: "QuickBooks Online",
  },
  eyebrow: "Intégration QuickBooks Online",
  h1: "Vos reçus dans QuickBooks Online, TPS/TVH et TVQ comprises",
  lead: "ReceiptOne est une application de reçus pour QuickBooks Online. Vous photographiez ou téléversez un reçu, ReceiptOne en lit le commerçant, la date, le total et les lignes de taxe, et le reçu part vers votre entreprise QuickBooks avec son image ou son PDF joint. Les reçus vont dans un seul sens, de ReceiptOne vers QuickBooks.",
  sections: [
    {
      id: "ce-qui-se-passe",
      h2: "Ce que devient chaque reçu dans QuickBooks",
      blocks: [
        {
          type: "p",
          text: "Dans les paramètres de l'intégration, vous choisissez ce que devient chaque reçu. Ce choix s'applique aux reçus pas encore envoyés; un reçu déjà dans QuickBooks garde son type de document.",
        },
        {
          type: "ul",
          items: [
            "Dépense (par défaut)\u00a0: une dépense payée à partir du compte de carte ou d'espèces que vous avez choisi.",
            "Facture à payer\u00a0: une facture au fournisseur du commerçant, inscrite au compte fournisseurs que vous choisissez. L'option «\u00a0Marquer les factures à payer comme payées\u00a0» est activée par défaut\u00a0: chaque facture est payée aussitôt à partir du compte de carte ou d'espèces du reçu. Désactivée, les factures restent ouvertes dans les comptes fournisseurs. Un reçu sans fournisseur part comme dépense.",
            "Écriture de journal pour les reçus avec taxe récupérable (désactivée par défaut)\u00a0: un reçu avec TPS, TVH ou TVQ part en écriture de journal qui inscrit le crédit de taxe sur les intrants exact. Les autres reçus partent en dépense ou en facture à payer, selon votre choix.",
          ],
        },
        {
          type: "p",
          text: "Chaque document porte l'image ou le PDF du reçu en pièce jointe, pour que la preuve soit à côté de l'écriture dans vos livres. Vous choisissez une seule fois où les reçus sont comptabilisés\u00a0: le compte d'où sont payés les paiements par carte, celui des paiements en espèces (facultatif; sans lui, un reçu payé comptant n'est pas envoyé) et un compte de dépenses par défaut. Chaque catégorie de reçu peut avoir son propre compte QuickBooks; une catégorie sans compte utilise le compte par défaut.",
        },
      ],
    },
    {
      id: "taxes-de-vente",
      h2: "TPS/TVH, TVQ et TVP",
      blocks: [
        {
          type: "p",
          text: "Avec l'option «\u00a0Inscrire les taxes de vente avec les codes de taxe QuickBooks\u00a0» activée, ce qui est le réglage par défaut, la taxe récupérable d'un reçu va sous le code de taxe QuickBooks correspondant et paraît dans vos rapports de taxes. La taxe récupérable, c'est la TPS, la TVH et la TVQ. La TVP est comptée dans le coût, puisqu'elle ne se récupère pas comme crédit de taxe sur les intrants. Un reçu de la Colombie-Britannique avec TPS et TVP utilise le code de la TPS, la TVP étant comprise dans le montant de la dépense.",
        },
        {
          type: "p",
          text: "Sur un reçu de repas et de frais de représentation, seule la part de la TPS/TVH que votre déclaration peut demander est inscrite comme taxe; le reste fait partie du coût. Si aucun code de taxe QuickBooks ne correspond à la taxe d'un reçu, le total est comptabilisé en un seul montant et le reçu vous est signalé. Option désactivée, chaque total est comptabilisé en un seul montant.",
        },
      ],
    },
    {
      id: "ce-qui-revient",
      h2: "Ce qui revient dans ReceiptOne",
      blocks: [
        {
          type: "p",
          text: "ReceiptOne lit les listes de votre entreprise pour que vous choisissiez dans vos propres livres au lieu de taper des noms :",
        },
        {
          type: "ul",
          items: [
            "Comptes\u00a0: votre plan comptable, pour les comptes de paiement, de dépenses et fournisseurs. Vous pouvez aussi ajouter des comptes de dépenses QuickBooks comme catégories ReceiptOne, chacune déjà liée à son compte.",
            "Fournisseurs\u00a0: importés à la connexion et quand vous actualisez les listes. Un commerçant est associé à un fournisseur par son nom, ou vous l'associez vous-même à un fournisseur existant.",
            "Codes de taxe\u00a0: lus à la connexion, quand vous actualisez les listes, puis chaque semaine.",
          ],
        },
        {
          type: "p",
          text: "Quand un fournisseur ou un compte change dans QuickBooks, Intuit en avise ReceiptOne et les listes se mettent à jour d'elles-mêmes en 15 minutes environ. Vous pouvez aussi les actualiser en tout temps. Les transactions QuickBooks ne sont pas importées\u00a0: vos dépenses, factures et opérations bancaires dans QuickBooks ne sont pas lues dans ReceiptOne.",
        },
      ],
    },
    {
      id: "envoi",
      h2: "Envoyer les reçus, vous-même ou automatiquement",
      blocks: [
        {
          type: "p",
          text: "Une fois vos reçus numérisés, vous pouvez les envoyer à QuickBooks vous-même\u00a0: choisissez-les dans la liste de la page de l'intégration, par année, ou ouvrez un reçu et choisissez Envoyer à QuickBooks. Chaque reçu affiche son état\u00a0: Dans QuickBooks, Modifié depuis l'envoi, ou Non accepté avec la raison.",
        },
        {
          type: "p",
          text: "L'envoi automatique reste désactivé tant que vous ne l'activez pas. Dans les paramètres, il s'appelle Synchronisation automatique. Une fois activé, les reçus nouveaux et modifiés sont envoyés en 15 minutes environ. Les reçus antérieurs s'envoient à partir de la liste.",
        },
        {
          type: "p",
          text: "Modifier un reçu déjà dans QuickBooks met à jour la même écriture, jamais une deuxième copie. Supprimer un reçu dans ReceiptOne ne le supprime pas dans QuickBooks\u00a0: vos livres ne changent pas parce qu'un reçu a été retiré. Si vous vous déconnectez, les reçus cessent de partir et les dépenses déjà dans QuickBooks y restent.",
        },
      ],
    },
    {
      id: "connexion",
      h2: "Comment connecter QuickBooks Online",
      blocks: [
        {
          type: "ol",
          items: [
            "Connectez-vous à l'application Web ReceiptOne et ouvrez Intégrations.",
            "Choisissez Se connecter à QuickBooks et connectez-vous à votre compte Intuit.",
            "Choisissez l'entreprise QuickBooks et autorisez l'accès. ReceiptOne lit alors les comptes, les codes de taxe et les fournisseurs de l'entreprise.",
            "Choisissez le compte des paiements par carte, celui des paiements en espèces si vous voulez envoyer les reçus payés comptant, et le compte de dépenses par défaut. Liez au besoin des catégories à leur propre compte, puis choisissez Dépense ou Facture à payer.",
            "Envoyez vos reçus à partir de la liste, ou activez l'envoi automatique.",
          ],
        },
      ],
    },
    {
      id: "limites",
      h2: "Les limites à connaître avant de vous connecter",
      blocks: [
        {
          type: "ul",
          items: [
            "La devise de base de l'entreprise QuickBooks doit être le CAD ou l'USD. Une entreprise dans une autre devise ne peut pas être connectée.",
            "Reçus d'entreprise seulement\u00a0: les reçus personnels ne sont jamais envoyés.",
            "La connexion et l'envoi nécessitent un essai ou un abonnement ReceiptOne actif. La déconnexion fonctionne toujours.",
            "Un reçu daté dans une période fermée dans QuickBooks n'est pas accepté, et un fichier de reçu de plus de 20 Mo est envoyé sans sa pièce jointe.",
          ],
        },
      ],
    },
  ],
  faq: {
    eyebrow: "FAQ",
    h2: "Questions sur QuickBooks Online",
    items: [
      {
        q: "ReceiptOne fonctionne-t-il avec QuickBooks Online au Canada?",
        a: "Oui. Connectez-le sous Intégrations dans l'application Web ReceiptOne. Chaque reçu part vers votre entreprise QuickBooks Online comme dépense ou facture à payer, ou comme écriture de journal s'il comporte une taxe récupérable et que vous avez activé cette option, toujours avec l'image ou le PDF du reçu joint. La devise de base de l'entreprise doit être le CAD ou l'USD.",
      },
      {
        q: "La TPS/TVH est-elle conservée quand les reçus vont dans QuickBooks Online?",
        a: "Oui. La TPS, la TVH et la TVQ récupérables vont sous le code de taxe QuickBooks correspondant, et la TVP est comptée dans le coût. Si aucun code de taxe ne correspond, le total est comptabilisé en un seul montant et le reçu est signalé.",
      },
      {
        q: "Les reçus peuvent-ils être envoyés automatiquement à QuickBooks?",
        a: "Oui, une fois l'envoi automatique activé; il reste désactivé tant que vous ne l'activez pas. Les reçus nouveaux et modifiés partent alors en 15 minutes environ. Modifier un reçu envoyé met à jour la même écriture dans QuickBooks; supprimer un reçu dans ReceiptOne ne le supprime pas de vos livres.",
      },
      {
        q: "ReceiptOne importe-t-il mes transactions QuickBooks?",
        a: "Non. ReceiptOne lit vos comptes, vos fournisseurs et vos codes de taxe pour que vous choisissiez où les reçus sont comptabilisés, mais il n'importe pas les dépenses, factures ou opérations bancaires de QuickBooks.",
      },
      {
        q: "Faut-il un forfait payant pour utiliser l'intégration QuickBooks?",
        a: `La connexion et l'envoi nécessitent un essai ou un abonnement actif. Tous les forfaits comprennent l'intégration, tout comme l'essai gratuit de ${TRIAL_DAYS} jours.`,
      },
    ],
  },
  related: {
    label: "Ailleurs sur ReceiptOne",
    links: [
      { href: "/fr/integrations/xero", label: "Intégration Xero" },
      { href: "/fr/integrations/freshbooks", label: "Intégration FreshBooks" },
      { href: "/fr/integrations", label: "Toutes les intégrations de ReceiptOne" },
      { href: "/fr#pricing", label: "Forfaits et tarifs de ReceiptOne" },
      {
        href: "/fr/faq#faq-accounting-software",
        label: "Intégrations comptables dans le Centre d'aide",
      },
    ],
  },
  cta: {
    h2: "Commencez à envoyer vos reçus à QuickBooks Online",
    body: `Essayez ReceiptOne gratuitement pendant ${TRIAL_DAYS} jours, connectez votre entreprise QuickBooks et envoyez vos premiers reçus.`,
    button: `Commencer l'essai gratuit de ${TRIAL_DAYS} jours`,
  },
};

export const QBO_COPY: Record<Lang, QboCopy> = { en: EN, fr: FR };
