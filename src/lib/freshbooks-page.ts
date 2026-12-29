import type { Lang } from "@/lib/locales";
import { TRIAL_DAYS } from "@/lib/pricing";
import {
  integrationCtaHref,
  type IntegrationCopy,
  type IntegrationSeo,
} from "@/lib/integration-page";

/**
 * /ca/integrations/freshbooks and /fr/integrations/freshbooks.
 *
 * Every statement is in the web portal (read-only reference, checked
 * 2026-12-21): functions/src/freshbooks/mapping.ts (DEFAULT_SETTINGS:
 * send_taxes on, attach_files on, auto_sync off, business_only on; the
 * expense in the receipt's own currency, nothing converted; up to two tax
 * slots, the rest summed as "Other taxes", a total without lines as "Tax",
 * no tax sent when it exceeds the amount before tax; vendor = merchant;
 * notes carry the category and the receipt's link), freshbooks/config.ts
 * (attachment limit 9 MB), freshbooks/companyLists.ts (businesses where the
 * login is owner or admin, their categories and taxes; categories cannot be
 * created over the API), freshbooks/connection.ts (the scheduled sync, same
 * cadence as Xero's: every 60 minutes), docs/mobile-sync/W14_freshbooks.md
 * and the portal's freshbooksPage.{en,fr}.json, whose labels and French
 * terms are used here. One way only.
 */

/** Content date: WebPage dateModified and the sitemap lastmod. */
export const FRESHBOOKS_UPDATED = "2026-12-23";

export const FRESHBOOKS_PATHS: Record<Lang, string> = {
  en: "/ca/integrations/freshbooks",
  fr: "/fr/integrations/freshbooks",
};

export const FRESHBOOKS_SEO: IntegrationSeo = {
  en: {
    title: "Receipt Scanner for FreshBooks, Canada | ReceiptOne",
    description: `Snap a receipt and it lands in FreshBooks as an expense with the file, its GST/HST and your category. Built for Canadian freelancers. ${TRIAL_DAYS} days free.`,
  },
  fr: {
    title: "Application de reçus pour FreshBooks | ReceiptOne",
    description: `Un reçu photographié arrive dans FreshBooks en dépense, avec le fichier, sa TPS/TVH et votre catégorie. Pour les autonomes canadiens. ${TRIAL_DAYS} jours gratuits.`,
  },
};

export function freshbooksCtaHref(lang: Lang): string {
  return integrationCtaHref("freshbooks", lang);
}

const EN: IntegrationCopy = {
  breadcrumb: {
    home: "ReceiptOne Canada",
    homePath: "/ca",
    parent: { label: "Integrations", path: "/ca/integrations" },
    current: "FreshBooks",
  },
  eyebrow: "FreshBooks integration",
  h1: "Receipts into FreshBooks as expenses",
  lead: "ReceiptOne is a receipt app for FreshBooks, built for Canadian freelancers and contractors. You photograph or upload a receipt, ReceiptOne reads the merchant, date, total and tax lines, and the receipt goes to FreshBooks as an expense with the photo or PDF attached. Receipts go one way, from ReceiptOne to your FreshBooks business.",
  sections: [
    {
      id: "what-happens",
      h2: "What each receipt becomes in FreshBooks",
      blocks: [
        {
          type: "p",
          text: "Each receipt becomes one expense in FreshBooks. The amount is what you paid, tax included, in the receipt's own currency: FreshBooks takes a currency on each expense, so nothing is converted. The vendor is the merchant's name, and the expense notes carry the receipt's category and a link back to the receipt in ReceiptOne.",
        },
        {
          type: "p",
          text: "The expense goes under the FreshBooks category linked to the receipt's category, or under your default expense category. ReceiptOne cannot create categories in FreshBooks, so you choose from the ones your business already has.",
        },
        {
          type: "p",
          text: "If your FreshBooks login reaches more than one business, you choose the business receipts go to. Switching to another business later starts its category choices from scratch, and receipts already sent stay in the business they went to.",
        },
        {
          type: "p",
          text: "The photo or PDF of the receipt is attached to the expense, so the proof sits next to it in FreshBooks. Attach the receipt file is on by default. A file over 9 MB is not attached: the expense is still sent, and ReceiptOne shows that the file was too large for FreshBooks.",
        },
      ],
    },
    {
      id: "sales-tax",
      h2: "GST/HST, PST and QST on FreshBooks expenses",
      blocks: [
        {
          type: "p",
          text: "Send the receipt's taxes is on by default. The tax amounts read from the receipt are added to the expense as up to two tax lines, each with a name, an amount and a percent. A receipt with GST and PST, or GST and QST, keeps both.",
        },
        {
          type: "p",
          text: "When your FreshBooks business has a tax with the same name, such as GST or HST, the expense uses that spelling, so FreshBooks reports group the amounts together. A receipt with more than two taxes sends the first as it is and adds the others together as Other taxes. A receipt that shows a tax total without separate lines sends one line named Tax.",
        },
        {
          type: "p",
          text: "FreshBooks does not accept a tax larger than the amount before tax. In that case the expense is sent without its taxes and ReceiptOne tells you why, so you can fix the receipt and send it again.",
        },
      ],
    },
    {
      id: "what-comes-back",
      h2: "What ReceiptOne reads from FreshBooks",
      blocks: [
        {
          type: "p",
          text: "When you connect, ReceiptOne reads the businesses your login can add expenses to, and the chosen business's expense categories and taxes. These fill the choices in the settings. After you add a category or a tax in FreshBooks, choose Refresh lists.",
        },
        {
          type: "p",
          text: "That is all that comes back. Your FreshBooks expenses, invoices, clients and bank transactions are not imported into ReceiptOne. For each receipt you send, ReceiptOne shows whether it is In FreshBooks, with a link to open it there, or why FreshBooks did not accept it, with FreshBooks' own message.",
        },
      ],
    },
    {
      id: "sending",
      h2: "Sending receipts, by hand or automatically",
      blocks: [
        {
          type: "p",
          text: "To send receipts to FreshBooks yourself, use Send receipts on the integration page. It lists the receipts that match your settings and are not in FreshBooks yet, and Send to FreshBooks sends them. A receipt FreshBooks refused earlier is tried again.",
        },
        {
          type: "p",
          text: "Send new receipts automatically is off until you turn it on. Once it is on, new and changed receipts go to FreshBooks about once an hour. Receipts from before are sent from the list, and Send receipts dated from lets you leave older ones out. Business receipts only is on by default, so personal receipts are not sent unless you turn it off.",
        },
        {
          type: "p",
          text: "Editing a receipt that is already in FreshBooks updates the same expense, never a second copy. Deleting a receipt in ReceiptOne does not delete the expense in FreshBooks. If you disconnect, receipts stop going out and the expenses already in FreshBooks stay there.",
        },
      ],
    },
    {
      id: "setup",
      h2: "How to connect FreshBooks",
      blocks: [
        {
          type: "ol",
          items: [
            "Sign in to the ReceiptOne web app and open Integrations.",
            "Choose Connect to FreshBooks, then sign in to FreshBooks as the owner or an admin of the business and allow access.",
            "If your login has several businesses, choose the one receipts go to.",
            "Choose the default expense category, and link receipt categories to their own FreshBooks categories if you like.",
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
            "Your role in the FreshBooks business must allow adding expenses: connect as its owner or an admin.",
            "Business receipts only by default: personal receipts are not sent unless you turn that setting off.",
            "Refunds cannot be sent to FreshBooks yet, and a receipt needs an amount and a date.",
            "Expenses go under categories your business already has; ReceiptOne does not create them.",
            "Sending needs an active ReceiptOne trial or subscription. What you already sent stays in FreshBooks.",
            "A receipt file over 9 MB is sent without its attachment.",
          ],
        },
      ],
    },
  ],
  faq: {
    eyebrow: "FAQ",
    h2: "FreshBooks questions",
    items: [
      {
        q: "Does ReceiptOne work with FreshBooks in Canada?",
        a: "Yes. Connect under Integrations in the ReceiptOne web app. Each receipt goes to your FreshBooks business as an expense, with its photo or PDF attached, under the category you choose.",
      },
      {
        q: "Are GST/HST and PST kept on FreshBooks expenses?",
        a: "Yes. The receipt's taxes go on the expense as up to two tax lines, with the names of your FreshBooks taxes when they match. More than two taxes: the first is kept and the rest are added together as Other taxes.",
      },
      {
        q: "How often are receipts sent to FreshBooks?",
        a: "When you choose, from the list, or about once an hour after you turn on automatic sending, which is off until you do. Editing a sent receipt updates the same expense in FreshBooks.",
      },
      {
        q: "My FreshBooks login has two businesses. Which one gets the receipts?",
        a: "The one you choose in the integration's settings. You can switch later; the new business starts with fresh category choices, and receipts already sent stay where they went.",
      },
      {
        q: "Does ReceiptOne import my FreshBooks expenses or invoices?",
        a: "No. ReceiptOne reads your businesses, categories and taxes so you can choose where receipts go, but it does not import expenses, invoices or other records from FreshBooks.",
      },
    ],
  },
  related: {
    label: "More from ReceiptOne",
    links: [
      { href: "/ca/integrations/quickbooks", label: "QuickBooks Online integration" },
      { href: "/ca/integrations/xero", label: "Xero integration" },
      { href: "/ca/integrations", label: "All ReceiptOne integrations" },
      { href: "/ca#pricing", label: "ReceiptOne plans and prices" },
      { href: "/faq#faq-accounting-software", label: "Accounting integrations in the Help Center" },
    ],
  },
  cta: {
    h2: "Start sending receipts to FreshBooks",
    body: `Try ReceiptOne free for ${TRIAL_DAYS} days, connect your FreshBooks business and send your first receipts.`,
    button: `Start your ${TRIAL_DAYS}-day free trial`,
  },
};

const FR: IntegrationCopy = {
  breadcrumb: {
    home: "ReceiptOne Canada",
    homePath: "/fr",
    parent: { label: "Intégrations", path: "/fr/integrations" },
    current: "FreshBooks",
  },
  eyebrow: "Intégration FreshBooks",
  h1: "Vos reçus dans FreshBooks, en dépenses",
  lead: "ReceiptOne est une application de reçus pour FreshBooks, pensée pour les travailleurs autonomes et les contractuels du Canada. Vous photographiez ou téléversez un reçu, ReceiptOne en lit le commerçant, la date, le total et les lignes de taxe, et le reçu part vers FreshBooks en dépense, avec la photo ou le PDF joint. Les reçus vont dans un seul sens, de ReceiptOne vers votre entreprise FreshBooks.",
  sections: [
    {
      id: "ce-qui-se-passe",
      h2: "Ce que devient chaque reçu dans FreshBooks",
      blocks: [
        {
          type: "p",
          text: "Chaque reçu devient une dépense dans FreshBooks. Le montant est celui que vous avez payé, taxes comprises, dans la devise du reçu\u00a0: FreshBooks accepte une devise sur chaque dépense, donc rien n'est converti. Le fournisseur est le nom du commerçant, et les notes de la dépense contiennent la catégorie du reçu et un lien vers le reçu dans ReceiptOne.",
        },
        {
          type: "p",
          text: "La dépense est classée dans la catégorie FreshBooks associée à la catégorie du reçu, ou dans votre catégorie de dépenses par défaut. ReceiptOne ne peut pas créer de catégories dans FreshBooks\u00a0: vous choisissez parmi celles que votre entreprise a déjà.",
        },
        {
          type: "p",
          text: "Si votre compte FreshBooks donne accès à plus d'une entreprise, vous choisissez celle qui reçoit les reçus. Changer d'entreprise plus tard repart de zéro pour ses choix de catégories, et les reçus déjà envoyés restent dans l'entreprise où ils sont allés.",
        },
        {
          type: "p",
          text: "La photo ou le PDF du reçu est joint à la dépense\u00a0: la pièce justificative reste à côté dans FreshBooks. L'option Joindre le fichier du reçu est activée par défaut. Un fichier de plus de 9 Mo n'est pas joint\u00a0: la dépense part quand même, et ReceiptOne indique que le fichier était trop lourd pour FreshBooks.",
        },
      ],
    },
    {
      id: "taxes-de-vente",
      h2: "TPS/TVH, TVP et TVQ sur les dépenses FreshBooks",
      blocks: [
        {
          type: "p",
          text: "L'option Envoyer les taxes du reçu est activée par défaut. Les montants de taxe lus sur le reçu sont ajoutés à la dépense, sur deux lignes de taxe au plus, chacune avec un nom, un montant et un pourcentage. Un reçu avec TPS et TVP, ou TPS et TVQ, garde les deux.",
        },
        {
          type: "p",
          text: "Quand votre entreprise FreshBooks a une taxe du même nom, comme la TPS ou la TVH, la dépense reprend son orthographe, pour que les rapports FreshBooks regroupent les montants. Un reçu qui compte plus de deux taxes envoie la première telle quelle et additionne les autres sous Other taxes. Un reçu qui n'affiche qu'un total de taxe, sans lignes distinctes, envoie une seule ligne nommée Tax.",
        },
        {
          type: "p",
          text: "FreshBooks n'accepte pas une taxe plus élevée que le montant avant taxes. Dans ce cas, la dépense part sans ses taxes et ReceiptOne vous en donne la raison, pour que vous corrigiez le reçu et l'envoyiez de nouveau.",
        },
      ],
    },
    {
      id: "ce-qui-revient",
      h2: "Ce que ReceiptOne lit dans FreshBooks",
      blocks: [
        {
          type: "p",
          text: "À la connexion, ReceiptOne lit les entreprises où votre compte peut ajouter des dépenses, ainsi que les catégories de dépenses et les taxes de l'entreprise choisie. Elles alimentent les choix des paramètres. Après avoir ajouté une catégorie ou une taxe dans FreshBooks, choisissez Actualiser les listes.",
        },
        {
          type: "p",
          text: "Rien d'autre ne revient. Vos dépenses, factures, clients et opérations bancaires FreshBooks ne sont pas importés dans ReceiptOne. Pour chaque reçu envoyé, ReceiptOne indique s'il est dans FreshBooks, avec un lien pour l'y ouvrir, ou pourquoi FreshBooks l'a refusé, avec le message de FreshBooks.",
        },
      ],
    },
    {
      id: "envoi",
      h2: "Envoyer les reçus vous-même ou automatiquement",
      blocks: [
        {
          type: "p",
          text: "Pour envoyer vos reçus à FreshBooks vous-même, utilisez Envoyer les reçus sur la page de l'intégration. La liste montre les reçus qui correspondent à vos paramètres et ne sont pas encore dans FreshBooks, et Envoyer à FreshBooks les envoie. Un reçu refusé plus tôt par FreshBooks est essayé de nouveau.",
        },
        {
          type: "p",
          text: "L'envoi automatique des nouveaux reçus reste désactivé tant que vous ne l'activez pas. Une fois activé, les reçus ajoutés ou modifiés partent vers FreshBooks environ une fois l'heure. Les reçus antérieurs s'envoient à partir de la liste, et le paramètre Envoyer les reçus datés à partir du permet d'écarter les plus anciens. L'option Reçus d'entreprise seulement est activée par défaut\u00a0: les reçus personnels ne sont pas envoyés, sauf si vous la désactivez.",
        },
        {
          type: "p",
          text: "Modifier un reçu déjà dans FreshBooks met à jour la même dépense, jamais une copie. Supprimer un reçu dans ReceiptOne ne supprime pas la dépense dans FreshBooks. Si vous vous déconnectez, les reçus cessent de partir et les dépenses déjà dans FreshBooks y restent.",
        },
      ],
    },
    {
      id: "connexion",
      h2: "Comment connecter FreshBooks",
      blocks: [
        {
          type: "ol",
          items: [
            "Ouvrez une session dans l'application Web ReceiptOne et allez dans Intégrations.",
            "Choisissez Connecter à FreshBooks, puis connectez-vous à FreshBooks comme propriétaire ou administrateur de l'entreprise et autorisez l'accès.",
            "Si votre compte donne accès à plusieurs entreprises, choisissez celle qui reçoit les reçus.",
            "Choisissez la catégorie de dépenses par défaut, et associez au besoin des catégories de reçus à leur propre catégorie FreshBooks.",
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
            "Votre rôle dans l'entreprise FreshBooks doit permettre d'ajouter des dépenses\u00a0: connectez-vous comme propriétaire ou administrateur.",
            "Reçus d'entreprise seulement par défaut\u00a0: les reçus personnels ne sont pas envoyés, sauf si vous désactivez ce réglage.",
            "Les remboursements ne peuvent pas encore être envoyés à FreshBooks, et un reçu doit avoir un montant et une date.",
            "Les dépenses vont dans des catégories que votre entreprise a déjà; ReceiptOne n'en crée pas.",
            "L'envoi nécessite un essai ou un abonnement ReceiptOne actif. Ce qui est déjà envoyé reste dans FreshBooks.",
            "Un fichier de reçu de plus de 9 Mo est envoyé sans sa pièce jointe.",
          ],
        },
      ],
    },
  ],
  faq: {
    eyebrow: "FAQ",
    h2: "Questions sur FreshBooks",
    items: [
      {
        q: "ReceiptOne fonctionne-t-il avec FreshBooks au Canada?",
        a: "Oui. Connectez-le sous Intégrations dans l'application Web ReceiptOne. Chaque reçu part vers votre entreprise FreshBooks en dépense, avec sa photo ou son PDF joint, dans la catégorie que vous choisissez.",
      },
      {
        q: "La TPS/TVH et la TVP sont-elles conservées sur les dépenses FreshBooks?",
        a: "Oui. Les taxes du reçu sont inscrites sur la dépense, sur deux lignes de taxe au plus, avec le nom de vos taxes FreshBooks quand il correspond. S'il y a plus de deux taxes, la première est gardée et les autres sont additionnées sous Other taxes.",
      },
      {
        q: "À quelle fréquence les reçus partent-ils vers FreshBooks?",
        a: "Quand vous le décidez, à partir de la liste, ou environ une fois l'heure après avoir activé l'envoi automatique, désactivé tant que vous ne l'activez pas. Modifier un reçu envoyé met à jour la même dépense dans FreshBooks.",
      },
      {
        q: "Mon compte FreshBooks a deux entreprises. Laquelle reçoit les reçus?",
        a: "Celle que vous choisissez dans les paramètres de l'intégration. Vous pouvez en changer plus tard; la nouvelle entreprise repart de zéro pour les catégories, et les reçus déjà envoyés restent où ils sont allés.",
      },
      {
        q: "ReceiptOne importe-t-il mes dépenses ou mes factures FreshBooks?",
        a: "Non. ReceiptOne lit vos entreprises, vos catégories et vos taxes pour que vous choisissiez où vont les reçus, mais il n'importe ni dépenses, ni factures, ni autres données de FreshBooks.",
      },
    ],
  },
  related: {
    label: "Ailleurs sur ReceiptOne",
    links: [
      { href: "/fr/integrations/quickbooks", label: "Intégration QuickBooks Online" },
      { href: "/fr/integrations/xero", label: "Intégration Xero" },
      { href: "/fr/integrations", label: "Toutes les intégrations de ReceiptOne" },
      { href: "/fr#pricing", label: "Forfaits et tarifs de ReceiptOne" },
      {
        href: "/fr/faq#faq-accounting-software",
        label: "Intégrations comptables dans le Centre d'aide",
      },
    ],
  },
  cta: {
    h2: "Commencez à envoyer vos reçus à FreshBooks",
    body: `Essayez ReceiptOne gratuitement pendant ${TRIAL_DAYS} jours, connectez votre entreprise FreshBooks et envoyez vos premiers reçus.`,
    button: `Commencer l'essai gratuit de ${TRIAL_DAYS} jours`,
  },
};

export const FRESHBOOKS_COPY: Record<Lang, IntegrationCopy> = { en: EN, fr: FR };
