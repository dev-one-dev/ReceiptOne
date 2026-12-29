import type { Lang } from "@/lib/locales";
import { TRIAL_DAYS } from "@/lib/pricing";
import { integrationCtaHref, type IntegrationSeo } from "@/lib/integration-page";

/**
 * /ca/integrations and /fr/integrations: the hub of the integration pages.
 *
 * Facts as on the app pages (quickbooks-page.ts, xero-page.ts,
 * freshbooks-page.ts) and the Telegram FAQ answer (Faq.tsx telegramQA, from
 * the portal's functions/src/telegram). Automatic sending: QuickBooks within
 * about 15 minutes, Xero and FreshBooks about once an hour, all off by
 * default. Plaid and Wealthsimple are not live and are not named.
 */

/** Content date: WebPage dateModified and the sitemap lastmod. */
export const HUB_UPDATED = "2026-12-21";

export const HUB_PATHS: Record<Lang, string> = {
  en: "/ca/integrations",
  fr: "/fr/integrations",
};

export const HUB_SEO: IntegrationSeo = {
  en: {
    title: "Integrations: QuickBooks, Xero, FreshBooks | ReceiptOne",
    description: `Send receipts from ReceiptOne to QuickBooks Online, Xero or FreshBooks with the file and sales tax, or add receipts by Telegram. ${TRIAL_DAYS} days free.`,
  },
  fr: {
    title: "Intégrations QuickBooks, Xero et FreshBooks | ReceiptOne",
    description: `Envoyez vos reçus de ReceiptOne à QuickBooks Online, Xero ou FreshBooks, fichier et taxes compris, ou ajoutez-les par Telegram. ${TRIAL_DAYS} jours gratuits.`,
  },
};

export function hubCtaHref(lang: Lang): string {
  return integrationCtaHref("integrations", lang);
}

export interface HubCard {
  name: string;
  text: string;
  facts: string[];
  href: string;
  linkLabel: string;
}

export interface HubCopy {
  breadcrumb: { home: string; homePath: string; current: string };
  eyebrow: string;
  h1: string;
  lead: string;
  accounting: { eyebrow: string; h2: string; cards: HubCard[] };
  telegram: { eyebrow: string; h2: string; card: HubCard };
  how: { eyebrow: string; h2: string; items: string[] };
  faq: { eyebrow: string; h2: string; items: { q: string; a: string }[] };
  related: { label: string; links: { href: string; label: string }[] };
  cta: { h2: string; body: string; button: string };
}

const EN: HubCopy = {
  breadcrumb: { home: "ReceiptOne Canada", homePath: "/ca", current: "Integrations" },
  eyebrow: "Integrations",
  h1: "Connect ReceiptOne to your accounting software",
  lead: "ReceiptOne reads your receipts and keeps their GST/HST. If you keep your books in QuickBooks Online, Xero or FreshBooks, connect it and send your receipts there with the file attached, so you do not type them in twice. Every plan includes the integrations, and so does the free trial.",
  accounting: {
    eyebrow: "Accounting software",
    h2: "Send receipts to your books",
    cards: [
      {
        name: "QuickBooks Online",
        text: "Each receipt becomes an expense or a bill, with its photo or PDF attached.",
        facts: [
          "GST/HST and QST on the matching tax code",
          "Accounts and vendors kept up to date",
          "Automatic sending within about 15 minutes",
        ],
        href: "/ca/integrations/quickbooks",
        linkLabel: "How the QuickBooks Online integration works",
      },
      {
        name: "Xero",
        text: "Each receipt goes in as Spend Money or a bill, with the file attached.",
        facts: [
          "Your own accounts and tax rate",
          "The receipt's tax amount kept",
          "Automatic sending about once an hour",
        ],
        href: "/ca/integrations/xero",
        linkLabel: "How the Xero integration works",
      },
      {
        name: "FreshBooks",
        text: "Each receipt becomes an expense with the file, under your own category.",
        facts: [
          "Up to two tax lines from the receipt",
          "Choose the business if you have several",
          "Automatic sending about once an hour",
        ],
        href: "/ca/integrations/freshbooks",
        linkLabel: "How the FreshBooks integration works",
      },
    ],
  },
  telegram: {
    eyebrow: "Messaging",
    h2: "Add receipts from Telegram",
    card: {
      name: "Telegram",
      text: "Send a receipt photo, image or PDF to the ReceiptOne bot: it reads the receipt, saves it to your account and replies with the merchant, amount and date.",
      facts: [
        "Connect by QR code from Integrations",
        "Ask the assistant or get your tax report",
        "Replies in English or French",
      ],
      href: "/faq#faq-telegram",
      linkLabel: "How to connect the Telegram bot",
    },
  },
  how: {
    eyebrow: "How it works",
    h2: "How sending works",
    items: [
      "One way: receipts go from ReceiptOne to your accounting software. Your transactions there are not imported into ReceiptOne.",
      "By hand or automatically: send receipts from the list whenever you like, or turn on automatic sending. It is off until you turn it on.",
      "Business receipts only by default. QuickBooks Online never receives personal receipts; for Xero and FreshBooks you can turn that setting off.",
      "Editing a sent receipt updates the same entry. Deleting a receipt in ReceiptOne does not remove it from your books.",
      "Connecting and sending need an active ReceiptOne trial or subscription. What you already sent stays in your books.",
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h2: "Integration questions",
    items: [
      {
        q: "Which accounting software does ReceiptOne work with?",
        a: "QuickBooks Online, Xero and FreshBooks. Connect one under Integrations in the ReceiptOne web app, and receipts go there with their photo or PDF attached.",
      },
      {
        q: "Do the integrations cost extra?",
        a: "No. Every ReceiptOne plan includes them, and so does the free trial. Connecting and sending need an active trial or subscription.",
      },
      {
        q: "Are receipts sent automatically?",
        a: "Only if you turn it on. Automatic sending is off by default. Once on, QuickBooks Online receives new and changed receipts within about 15 minutes, and Xero and FreshBooks about once an hour.",
      },
      {
        q: "Does ReceiptOne read my transactions from my accounting software?",
        a: "No. It reads the lists it needs to place receipts, such as accounts, categories and tax rates, but it does not import your transactions, invoices or bank lines.",
      },
    ],
  },
  related: {
    label: "More from ReceiptOne",
    links: [
      { href: "/ca#pricing", label: "ReceiptOne plans and prices" },
      { href: "/ca/accountants", label: "Free client access for accountants" },
      { href: "/faq#faq-accounting-software", label: "Accounting integrations in the Help Center" },
    ],
  },
  cta: {
    h2: "Connect your books to ReceiptOne",
    body: `Try ReceiptOne free for ${TRIAL_DAYS} days and send your first receipts to QuickBooks Online, Xero or FreshBooks.`,
    button: `Start your ${TRIAL_DAYS}-day free trial`,
  },
};

const FR: HubCopy = {
  breadcrumb: { home: "ReceiptOne Canada", homePath: "/fr", current: "Intégrations" },
  eyebrow: "Intégrations",
  h1: "Reliez ReceiptOne à votre logiciel comptable",
  lead: "ReceiptOne lit vos reçus et conserve leur TPS/TVH. Si vous tenez vos livres dans QuickBooks Online, Xero ou FreshBooks, connectez-le et envoyez-y vos reçus avec le fichier joint, sans les saisir deux fois. Tous les forfaits comprennent les intégrations, tout comme l'essai gratuit.",
  accounting: {
    eyebrow: "Logiciels comptables",
    h2: "Envoyez vos reçus dans vos livres",
    cards: [
      {
        name: "QuickBooks Online",
        text: "Chaque reçu devient une dépense ou une facture à payer, avec sa photo ou son PDF joint.",
        facts: [
          "TPS/TVH et TVQ sous le bon code de taxe",
          "Comptes et fournisseurs tenus à jour",
          "Envoi automatique en 15 minutes environ",
        ],
        href: "/fr/integrations/quickbooks",
        linkLabel: "Comment fonctionne l'intégration QuickBooks Online",
      },
      {
        name: "Xero",
        text: "Chaque reçu part en dépense payée ou en facture à payer, fichier joint.",
        facts: [
          "Vos propres comptes et votre taux de taxe",
          "Le montant de taxe du reçu conservé",
          "Envoi automatique environ une fois l'heure",
        ],
        href: "/fr/integrations/xero",
        linkLabel: "Comment fonctionne l'intégration Xero",
      },
      {
        name: "FreshBooks",
        text: "Chaque reçu devient une dépense avec le fichier, dans votre propre catégorie.",
        facts: [
          "Jusqu'à deux lignes de taxe du reçu",
          "Choix de l'entreprise si vous en avez plusieurs",
          "Envoi automatique environ une fois l'heure",
        ],
        href: "/fr/integrations/freshbooks",
        linkLabel: "Comment fonctionne l'intégration FreshBooks",
      },
    ],
  },
  telegram: {
    eyebrow: "Messagerie",
    h2: "Ajoutez des reçus à partir de Telegram",
    card: {
      name: "Telegram",
      text: "Envoyez la photo d'un reçu, une image ou un PDF au robot ReceiptOne\u00a0: il lit le reçu, l'enregistre dans votre compte et vous répond avec le commerçant, le montant et la date.",
      facts: [
        "Connexion par code QR dans Intégrations",
        "Questions à l'assistant et rapport fiscal",
        "Réponses en français ou en anglais",
      ],
      href: "/fr/faq#faq-telegram",
      linkLabel: "Comment connecter le robot Telegram",
    },
  },
  how: {
    eyebrow: "Fonctionnement",
    h2: "Comment fonctionne l'envoi",
    items: [
      "Un seul sens\u00a0: les reçus vont de ReceiptOne vers votre logiciel comptable. Vos transactions de ce logiciel ne sont pas importées dans ReceiptOne.",
      "Vous-même ou automatiquement\u00a0: envoyez vos reçus à partir de la liste quand vous voulez, ou activez l'envoi automatique, désactivé tant que vous ne l'activez pas.",
      "Reçus d'entreprise seulement par défaut. QuickBooks Online ne reçoit jamais de reçus personnels; pour Xero et FreshBooks, vous pouvez désactiver ce réglage.",
      "Modifier un reçu envoyé met à jour la même écriture. Supprimer un reçu dans ReceiptOne ne le retire pas de vos livres.",
      "La connexion et l'envoi nécessitent un essai ou un abonnement ReceiptOne actif. Ce qui est déjà envoyé reste dans vos livres.",
    ],
  },
  faq: {
    eyebrow: "FAQ",
    h2: "Questions sur les intégrations",
    items: [
      {
        q: "Avec quels logiciels comptables ReceiptOne fonctionne-t-il?",
        a: "QuickBooks Online, Xero et FreshBooks. Connectez-en un sous Intégrations dans l'application Web ReceiptOne, et vos reçus y partent avec leur photo ou leur PDF joint.",
      },
      {
        q: "Les intégrations coûtent-elles plus cher?",
        a: "Non. Tous les forfaits ReceiptOne les comprennent, tout comme l'essai gratuit. La connexion et l'envoi nécessitent un essai ou un abonnement actif.",
      },
      {
        q: "Les reçus sont-ils envoyés automatiquement?",
        a: "Seulement si vous l'activez. L'envoi automatique est désactivé par défaut. Une fois activé, QuickBooks Online reçoit les reçus ajoutés ou modifiés en 15 minutes environ, et Xero et FreshBooks environ une fois l'heure.",
      },
      {
        q: "ReceiptOne lit-il les transactions de mon logiciel comptable?",
        a: "Non. Il lit les listes dont il a besoin pour classer les reçus, comme les comptes, les catégories et les taux de taxe, mais il n'importe ni vos transactions, ni vos factures, ni vos lignes bancaires.",
      },
    ],
  },
  related: {
    label: "Ailleurs sur ReceiptOne",
    links: [
      { href: "/fr#pricing", label: "Forfaits et tarifs de ReceiptOne" },
      { href: "/fr/comptables", label: "Accès client gratuit pour les comptables" },
      {
        href: "/fr/faq#faq-accounting-software",
        label: "Intégrations comptables dans le Centre d'aide",
      },
    ],
  },
  cta: {
    h2: "Reliez vos livres à ReceiptOne",
    body: `Essayez ReceiptOne gratuitement pendant ${TRIAL_DAYS} jours et envoyez vos premiers reçus à QuickBooks Online, Xero ou FreshBooks.`,
    button: `Commencer l'essai gratuit de ${TRIAL_DAYS} jours`,
  },
};

export const HUB_COPY: Record<Lang, HubCopy> = { en: EN, fr: FR };
