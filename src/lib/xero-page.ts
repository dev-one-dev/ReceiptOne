import type { Lang } from "@/lib/locales";
import { TRIAL_DAYS } from "@/lib/pricing";
import {
  integrationCtaHref,
  type IntegrationCopy,
  type IntegrationSeo,
} from "@/lib/integration-page";

/**
 * /ca/integrations/xero and /fr/integrations/xero.
 *
 * Every statement is in the web portal (read-only reference, checked
 * 2026-12-21): functions/src/xero/mapping.ts (DEFAULT_SETTINGS: export_as
 * "spend_money", bill_status "DRAFT", attach_files on, auto_sync off,
 * business_only on; one line tax included; the receipt's tax kept, two lines
 * when the chosen rate gives more; currency and Bank of Canada conversion),
 * xero/config.ts (attachment limit 9 MB), xero/syncReceipt.ts (contact by
 * exact name or created; an edit updates the same document),
 * xero/companyLists.ts (accounts, tax rates, base currency, lock date),
 * xero/callables.ts (xeroAutoSync every 60 minutes), docs/mobile-sync/
 * W13_bank_plaid_xero.md (one way: nothing is read back into ReceiptOne's
 * books) and the portal's xeroPage.{en,fr}.json, whose labels and French
 * terms are used here. Hubdoc is named only as a tool the reader may use.
 */

/** Content date: WebPage dateModified and the sitemap lastmod. */
export const XERO_UPDATED = "2026-12-23";

export const XERO_PATHS: Record<Lang, string> = {
  en: "/ca/integrations/xero",
  fr: "/fr/integrations/xero",
};

export const XERO_SEO: IntegrationSeo = {
  en: {
    title: "Send Receipts to Xero, Canada | ReceiptOne",
    description: `ReceiptOne sends each receipt to Xero as Spend Money or a bill, image attached, mapped to your accounts and GST/HST rates. ${TRIAL_DAYS} days free.`,
  },
  fr: {
    title: "Application de reçus pour Xero | ReceiptOne",
    description: `ReceiptOne envoie chaque reçu à Xero en dépense payée ou en facture à payer, image jointe, sur vos comptes et votre taux de TPS/TVH. ${TRIAL_DAYS} jours gratuits.`,
  },
};

export function xeroCtaHref(lang: Lang): string {
  return integrationCtaHref("xero", lang);
}

const EN: IntegrationCopy = {
  breadcrumb: {
    home: "ReceiptOne Canada",
    homePath: "/ca",
    parent: { label: "Integrations", path: "/ca/integrations" },
    current: "Xero",
  },
  eyebrow: "Xero integration",
  h1: "Receipts into Xero, with the file attached",
  lead: "ReceiptOne is a receipt capture app for Xero, built for Canadian freelancers and contractors. You photograph or upload a receipt, ReceiptOne reads the merchant, date, total and sales tax, and you send receipts to Xero with the photo or PDF attached. Receipts go one way, from ReceiptOne to your Xero organisation.",
  sections: [
    {
      id: "what-happens",
      h2: "What each receipt becomes in Xero",
      blocks: [
        {
          type: "p",
          text: "In the integration's settings you choose how receipts are recorded. The choice applies to every receipt you send.",
        },
        {
          type: "ul",
          items: [
            "Spend Money (the default): the receipt is recorded as already paid, from the bank or credit card account you choose under Paid from. When the matching line arrives in your Xero bank feed, choose Match in bank reconciliation, not Create, so the expense is not recorded twice.",
            "Bill: the receipt is recorded as a bill from the supplier, for you to pay or mark as paid in Xero. Bills go in as Draft by default, or as Approved (awaiting payment) if you choose that status.",
          ],
        },
        {
          type: "p",
          text: "Each transaction has one line with the amount paid, tax included, on the Xero account linked to the receipt's category, or on your default expense account. The supplier is the merchant's name: ReceiptOne uses the Xero contact with that exact name, or creates it. The reference is the receipt's ReceiptOne number, and the transaction links back to the receipt.",
        },
        {
          type: "p",
          text: "The photo or PDF of the receipt is attached to the Xero transaction, so the proof sits next to the entry. Attach the receipt file is on by default. A file over 9 MB is not attached: the transaction is still sent, and ReceiptOne shows that the file was too large for Xero.",
        },
      ],
    },
    {
      id: "sales-tax",
      h2: "GST/HST on receipts sent to Xero",
      blocks: [
        {
          type: "p",
          text: "You pick the tax rate applied to receipts that carry tax, from the tax rates set up in your own Xero organisation, such as your GST or HST rate. Nothing is hard-coded. A receipt with no tax goes on a line with no tax.",
        },
        {
          type: "p",
          text: "The receipt's own tax amount is kept. When your rate on the whole amount gives the receipt's tax, the receipt goes as one line. When the receipt shows less tax, for example because part of the purchase was not taxed, it goes as two lines: a part taxed at your rate, whose tax equals the receipt's tax, and the rest with no tax. ReceiptOne notes that it was sent as two lines so the tax amount matches the receipt.",
        },
        {
          type: "p",
          text: "When a receipt shows more tax than your rate allows on its total, it goes as one line at that rate and Xero works out the tax. ReceiptOne flags the receipt so you can check it before you rely on Xero's GST/HST figures.",
        },
        {
          type: "p",
          text: "Spend Money is recorded in the currency of the account it is paid from. A bill is in the receipt's currency when your Xero plan has multi-currency, otherwise in your base currency. When an amount is converted, ReceiptOne uses the receipt's own exchange rate or the Bank of Canada rate for its date and notes the original amount on the line. The receipt in ReceiptOne keeps its original amount. If no rate is available for that date, the receipt is not sent.",
        },
      ],
    },
    {
      id: "what-comes-back",
      h2: "What ReceiptOne reads from Xero",
      blocks: [
        {
          type: "p",
          text: "When you connect, ReceiptOne reads your organisation's expense accounts, the bank and credit card accounts receipts can be paid from, its tax rates, its base currency and its lock date. These fill the choices in the settings. After you add an account or a tax rate in Xero, choose Refresh lists.",
        },
        {
          type: "p",
          text: "That is all that comes back. Your Xero bank lines, bills, contacts and other transactions are not imported into ReceiptOne. For each receipt you send, ReceiptOne shows whether it is In Xero, with a link to open it there, or why Xero did not accept it, with Xero's own message.",
        },
      ],
    },
    {
      id: "sending",
      h2: "Sending receipts, by hand or automatically",
      blocks: [
        {
          type: "p",
          text: "To send receipts to Xero yourself, use Send receipts on the integration page. It lists the receipts that match your settings and are not in Xero yet, and Send to Xero sends them. A receipt Xero refused earlier is tried again.",
        },
        {
          type: "p",
          text: "Send new receipts automatically is off until you turn it on. Once it is on, new and changed receipts go to Xero about once an hour. Receipts from before are sent from the list, and Send receipts dated from lets you leave older ones out. Business receipts only is on by default, so personal receipts are not sent unless you turn it off.",
        },
        {
          type: "p",
          text: "Editing a receipt that is already in Xero updates the same transaction, never a second copy. Xero does not allow a reconciled or paid transaction to be changed, so ReceiptOne tells you when an edit could not be sent for that reason. Deleting a receipt in ReceiptOne does not delete it in Xero. If you disconnect, receipts stop going out and everything already in Xero stays there.",
        },
      ],
    },
    {
      id: "setup",
      h2: "How to connect Xero",
      blocks: [
        {
          type: "ol",
          items: [
            "Sign in to the ReceiptOne web app and open Integrations.",
            "Choose Connect to Xero, sign in to Xero and allow access. Tick one organisation only.",
            "ReceiptOne reads the organisation's accounts and tax rates.",
            "Choose Spend Money or Bill, the account receipts are paid from, the default expense account and the tax rate. Link receipt categories to their own Xero accounts if you like.",
            "Save, then send your receipts from the list, or turn on automatic sending.",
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
            "One Xero organisation at a time. To send to another one, connect again and choose it.",
            "Business receipts only by default: personal receipts are not sent unless you turn that setting off.",
            "Refunds cannot be sent to Xero yet, and a receipt needs an amount and a date.",
            "A receipt dated in a period your organisation has locked is not accepted, and a reconciled or paid transaction cannot be changed from ReceiptOne.",
            "Sending needs an active ReceiptOne trial or subscription. What you already sent stays in Xero.",
            "A receipt file over 9 MB is sent without its attachment.",
          ],
        },
      ],
    },
  ],
  faq: {
    eyebrow: "FAQ",
    h2: "Xero questions",
    items: [
      {
        q: "Does ReceiptOne work with Xero in Canada?",
        a: "Yes. Connect under Integrations in the ReceiptOne web app. Each receipt goes to your Xero organisation as Spend Money or a bill, with its photo or PDF attached, on the accounts and tax rate you choose.",
      },
      {
        q: "How is GST/HST handled when receipts go to Xero?",
        a: "Receipts that carry tax go on the Xero tax rate you chose, and the receipt's own tax amount is kept. If only part of a receipt was taxed, it goes as two lines, a taxed part and an untaxed part, so the tax in Xero matches the receipt.",
      },
      {
        q: "How often are receipts sent to Xero?",
        a: "When you choose, from the list, or about once an hour after you turn on automatic sending, which is off until you do. Editing a sent receipt updates the same transaction, unless it is reconciled or paid in Xero.",
      },
      {
        q: "I use Hubdoc today. Can I use ReceiptOne for my receipts instead?",
        a: "Yes. ReceiptOne sends receipts to Xero on its own: it reads the receipt, keeps its sales tax and sends it as Spend Money or a bill with the file attached. If you keep Hubdoc as well, send each receipt from one of them only, so it is not recorded twice in Xero.",
      },
      {
        q: "Does ReceiptOne import my Xero transactions?",
        a: "No. ReceiptOne reads your accounts and tax rates so you can choose where receipts go, but it does not import bank lines, bills or other transactions from Xero.",
      },
    ],
  },
  related: {
    label: "More from ReceiptOne",
    links: [
      { href: "/ca/integrations/quickbooks", label: "QuickBooks Online integration" },
      { href: "/ca/integrations/freshbooks", label: "FreshBooks integration" },
      { href: "/ca/integrations", label: "All ReceiptOne integrations" },
      { href: "/ca#pricing", label: "ReceiptOne plans and prices" },
      { href: "/faq#faq-accounting-software", label: "Accounting integrations in the Help Center" },
    ],
  },
  cta: {
    h2: "Start sending receipts to Xero",
    body: `Try ReceiptOne free for ${TRIAL_DAYS} days, connect your Xero organisation and send your first receipts.`,
    button: `Start your ${TRIAL_DAYS}-day free trial`,
  },
};

const FR: IntegrationCopy = {
  breadcrumb: {
    home: "ReceiptOne Canada",
    homePath: "/fr",
    parent: { label: "Intégrations", path: "/fr/integrations" },
    current: "Xero",
  },
  eyebrow: "Intégration Xero",
  h1: "Vos reçus dans Xero, fichier joint",
  lead: "ReceiptOne est une application de reçus pour Xero, pensée pour les travailleurs autonomes et les contractuels du Canada. Vous photographiez ou téléversez un reçu, ReceiptOne en lit le commerçant, la date, le total et les taxes, et vous envoyez vos reçus numérisés à Xero avec la photo ou le PDF joint. Les reçus vont dans un seul sens, de ReceiptOne vers votre organisation Xero.",
  sections: [
    {
      id: "ce-qui-se-passe",
      h2: "Ce que devient chaque reçu dans Xero",
      blocks: [
        {
          type: "p",
          text: "Dans les paramètres de l'intégration, vous choisissez comment les reçus sont inscrits. Ce choix s'applique à tous les reçus envoyés.",
        },
        {
          type: "ul",
          items: [
            "Dépense payée (Spend Money), le choix par défaut\u00a0: le reçu est inscrit comme déjà payé, à partir du compte bancaire ou de carte de crédit choisi sous Payé à partir de. Quand la ligne correspondante arrive dans votre flux bancaire Xero, choisissez «\u00a0Match\u00a0» dans le rapprochement bancaire, et non «\u00a0Create\u00a0», pour que la dépense ne soit pas inscrite deux fois.",
            "Facture à payer (Bill)\u00a0: le reçu est inscrit comme une facture du fournisseur, à payer ou à marquer comme payée dans Xero. Les factures arrivent en brouillon par défaut, ou approuvées (en attente de paiement) si vous choisissez ce statut.",
          ],
        },
        {
          type: "p",
          text: "Chaque transaction compte une ligne avec le montant payé, taxes comprises, sur le compte Xero associé à la catégorie du reçu, ou sur votre compte de dépenses par défaut. Le fournisseur est le nom du commerçant\u00a0: ReceiptOne utilise le contact Xero qui porte exactement ce nom, ou le crée. La référence est le numéro du reçu dans ReceiptOne, et la transaction renvoie au reçu.",
        },
        {
          type: "p",
          text: "La photo ou le PDF du reçu est joint à la transaction Xero\u00a0: la pièce justificative reste à côté de l'écriture. L'option Joindre le fichier du reçu est activée par défaut. Un fichier de plus de 9 Mo n'est pas joint\u00a0: la transaction part quand même, et ReceiptOne indique que le fichier était trop lourd pour Xero.",
        },
      ],
    },
    {
      id: "taxes-de-vente",
      h2: "La TPS/TVH des reçus envoyés à Xero",
      blocks: [
        {
          type: "p",
          text: "Vous choisissez le taux de taxe appliqué aux reçus taxés parmi les taux configurés dans votre propre organisation Xero, par exemple votre taux de TPS ou de TVH. Rien n'est fixé d'avance. Un reçu sans taxe part sur une ligne sans taxe.",
        },
        {
          type: "p",
          text: "Le montant de taxe du reçu est conservé. Quand votre taux appliqué au montant total donne la taxe du reçu, le reçu part en une seule ligne. Quand le reçu affiche moins de taxe, par exemple parce qu'une partie de l'achat n'était pas taxée, il part en deux lignes\u00a0: une partie taxée à votre taux, dont la taxe égale celle du reçu, et le reste sans taxe. ReceiptOne indique qu'il a été envoyé en deux lignes pour que le montant de taxe corresponde au reçu.",
        },
        {
          type: "p",
          text: "Quand un reçu affiche plus de taxe que votre taux ne le permet sur son total, il part en une ligne à ce taux et Xero calcule la taxe. ReceiptOne signale ce reçu pour que vous le vérifiiez avant de vous fier aux montants de TPS/TVH de Xero.",
        },
        {
          type: "p",
          text: "Une dépense payée est inscrite dans la devise du compte d'où elle est payée. Une facture est dans la devise du reçu si votre forfait Xero offre le multidevise, sinon dans votre devise de base. Quand un montant est converti, ReceiptOne utilise le taux de change du reçu ou le taux de la Banque du Canada à sa date, et note le montant d'origine sur la ligne. Le reçu garde son montant d'origine dans ReceiptOne. Si aucun taux n'est disponible pour cette date, le reçu n'est pas envoyé.",
        },
      ],
    },
    {
      id: "ce-qui-revient",
      h2: "Ce que ReceiptOne lit dans Xero",
      blocks: [
        {
          type: "p",
          text: "À la connexion, ReceiptOne lit les comptes de dépenses de votre organisation, les comptes bancaires et de carte de crédit d'où les reçus peuvent être payés, ses taux de taxe, sa devise de base et sa date de verrouillage. Ils alimentent les choix des paramètres. Après avoir ajouté un compte ou un taux de taxe dans Xero, choisissez Actualiser les listes.",
        },
        {
          type: "p",
          text: "Rien d'autre ne revient. Vos lignes bancaires, factures, contacts et autres transactions Xero ne sont pas importés dans ReceiptOne. Pour chaque reçu envoyé, ReceiptOne indique s'il est dans Xero, avec un lien pour l'y ouvrir, ou pourquoi Xero l'a refusé, avec le message de Xero.",
        },
      ],
    },
    {
      id: "envoi",
      h2: "Envoyer les reçus vous-même ou automatiquement",
      blocks: [
        {
          type: "p",
          text: "Pour envoyer vos reçus à Xero vous-même, utilisez Envoyer les reçus sur la page de l'intégration. La liste montre les reçus qui correspondent à vos paramètres et ne sont pas encore dans Xero, et Envoyer à Xero les envoie. Un reçu refusé plus tôt par Xero est essayé de nouveau.",
        },
        {
          type: "p",
          text: "L'envoi automatique des nouveaux reçus reste désactivé tant que vous ne l'activez pas. Une fois activé, les reçus ajoutés ou modifiés partent vers Xero environ une fois l'heure. Les reçus antérieurs s'envoient à partir de la liste, et le paramètre Envoyer les reçus datés à partir du permet d'écarter les plus anciens. L'option Reçus d'entreprise seulement est activée par défaut\u00a0: les reçus personnels ne sont pas envoyés, sauf si vous la désactivez.",
        },
        {
          type: "p",
          text: "Modifier un reçu déjà dans Xero met à jour la même transaction, jamais une copie. Xero ne permet pas de modifier une transaction rapprochée ou payée\u00a0: ReceiptOne vous indique alors que la modification n'a pas pu être envoyée. Supprimer un reçu dans ReceiptOne ne le supprime pas dans Xero. Si vous vous déconnectez, les reçus cessent de partir et tout ce qui est déjà dans Xero y reste.",
        },
      ],
    },
    {
      id: "connexion",
      h2: "Comment connecter Xero",
      blocks: [
        {
          type: "ol",
          items: [
            "Ouvrez une session dans l'application Web ReceiptOne et allez dans Intégrations.",
            "Choisissez Connecter à Xero, connectez-vous à Xero et autorisez l'accès. Cochez une seule organisation.",
            "ReceiptOne lit les comptes et les taux de taxe de l'organisation.",
            "Choisissez Dépense payée ou Facture à payer, le compte d'où les reçus sont payés, le compte de dépenses par défaut et le taux de taxe. Associez au besoin des catégories à leur propre compte Xero.",
            "Enregistrez, puis envoyez vos reçus à partir de la liste, ou activez l'envoi automatique.",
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
            "Une seule organisation Xero à la fois. Pour envoyer à une autre, reconnectez-vous et choisissez-la.",
            "Reçus d'entreprise seulement par défaut\u00a0: les reçus personnels ne sont pas envoyés, sauf si vous désactivez ce réglage.",
            "Les remboursements ne peuvent pas encore être envoyés à Xero, et un reçu doit avoir un montant et une date.",
            "Un reçu daté dans une période verrouillée par votre organisation n'est pas accepté, et une transaction rapprochée ou payée ne peut plus être modifiée à partir de ReceiptOne.",
            "L'envoi nécessite un essai ou un abonnement ReceiptOne actif. Ce qui est déjà envoyé reste dans Xero.",
            "Un fichier de reçu de plus de 9 Mo est envoyé sans sa pièce jointe.",
          ],
        },
      ],
    },
  ],
  faq: {
    eyebrow: "FAQ",
    h2: "Questions sur Xero",
    items: [
      {
        q: "ReceiptOne fonctionne-t-il avec Xero au Canada?",
        a: "Oui. Connectez-le sous Intégrations dans l'application Web ReceiptOne. Chaque reçu part vers votre organisation Xero en dépense payée ou en facture à payer, avec sa photo ou son PDF joint, sur les comptes et le taux de taxe que vous choisissez.",
      },
      {
        q: "Comment la TPS/TVH est-elle traitée quand les reçus vont dans Xero?",
        a: "Les reçus taxés partent sur le taux de taxe Xero que vous avez choisi, et le montant de taxe du reçu est conservé. Si une partie seulement du reçu était taxée, il part en deux lignes, une partie taxée et une partie non taxée, pour que la taxe dans Xero corresponde au reçu.",
      },
      {
        q: "À quelle fréquence les reçus partent-ils vers Xero?",
        a: "Quand vous le décidez, à partir de la liste, ou environ une fois l'heure après avoir activé l'envoi automatique, désactivé tant que vous ne l'activez pas. Modifier un reçu envoyé met à jour la même transaction, sauf si elle est rapprochée ou payée dans Xero.",
      },
      {
        q: "J'utilise Hubdoc. Puis-je plutôt utiliser ReceiptOne pour mes reçus?",
        a: "Oui. ReceiptOne envoie lui-même les reçus à Xero\u00a0: il lit le reçu, conserve ses taxes et l'envoie en dépense payée ou en facture à payer, fichier joint. Si vous gardez aussi Hubdoc, envoyez chaque reçu à partir d'un seul des deux, pour qu'il ne soit pas inscrit deux fois dans Xero.",
      },
      {
        q: "ReceiptOne importe-t-il mes transactions Xero?",
        a: "Non. ReceiptOne lit vos comptes et vos taux de taxe pour que vous choisissiez où vont les reçus, mais il n'importe pas les lignes bancaires, les factures ni les autres transactions de Xero.",
      },
    ],
  },
  related: {
    label: "Ailleurs sur ReceiptOne",
    links: [
      { href: "/fr/integrations/quickbooks", label: "Intégration QuickBooks Online" },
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
    h2: "Commencez à envoyer vos reçus à Xero",
    body: `Essayez ReceiptOne gratuitement pendant ${TRIAL_DAYS} jours, connectez votre organisation Xero et envoyez vos premiers reçus.`,
    button: `Commencer l'essai gratuit de ${TRIAL_DAYS} jours`,
  },
};

export const XERO_COPY: Record<Lang, IntegrationCopy> = { en: EN, fr: FR };
