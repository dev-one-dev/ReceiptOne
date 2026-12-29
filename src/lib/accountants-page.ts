import type { Lang } from "@/lib/locales";
import { appUrl, SITE_URL } from "@/lib/external";
import { formatPrice, formatPriceFr, getPlan, TRIAL_DAYS } from "@/lib/pricing";
import type { IntegrationCopy, IntegrationSeo } from "@/lib/integration-page";

/**
 * /ca/accountants and /fr/comptables: free, read-only client access for
 * accountants and bookkeepers. Rendered by AccountantsPage on the
 * IntegrationPage layout.
 *
 * Every statement is in the web portal or the mobile functions (read-only
 * references, checked 2026-12-21): accountant.{en,fr}.json, whose labels and
 * French terms are used here; InviteAccountantDialog.tsx (name and e-mail
 * optional, photos and "Business receipts only" on by default, Data from,
 * Access until); accountant_functions.js (an invite needs an active trial or
 * subscription, works once, 14 days; 3 accountants with access and 5 pending
 * invites per client; existing access is not tied to the client's
 * subscription; period ZIP up to 24 months); emailAccountantInvite (live);
 * AccountantClients.tsx and AccountantReport.tsx (client list, report tiles,
 * receipts, downloads); annualTaxReport.ts (T2125 parts and lines, Chart A,
 * line 9936); assetsPage.{en,fr}.json (CCA by class estimated on the Assets
 * page and written to the tax year by the client; recapture and terminal loss
 * not carried over), or CCA entered by hand. There is no way for an accountant to ask a client
 * for access from the app, and no GST/HST return in the accountant's view.
 */

/** Content date: WebPage dateModified and the sitemap lastmod. */
export const ACCOUNTANTS_UPDATED = "2026-12-22";

export const ACCOUNTANTS_PATHS: Record<Lang, string> = {
  en: "/ca/accountants",
  fr: "/fr/comptables",
};

export const ACCOUNTANTS_SEO: IntegrationSeo = {
  en: {
    title: "Receipt App for Accountants: Free Client Access | ReceiptOne",
    description:
      "Get free read-only access to your clients' T2125 reports, receipts and mileage. They snap receipts in ReceiptOne, you get organized records at tax time.",
  },
  fr: {
    title: "Application de reçus pour comptables | ReceiptOne",
    description:
      "Accès gratuit en lecture seule aux rapports T2125, aux reçus et au kilométrage de vos clients travailleurs autonomes. Aucun logiciel à acheter.",
  },
};

/** Trial link for the self-employed visitor, tagged with this page. */
export function accountantsCtaHref(lang: Lang): string {
  return `${appUrl("/signup")}?utm_source=landing&utm_medium=accountants-page&utm_campaign=accountants&utm_content=${lang}`;
}

/** Id of the "Send this to your clients" block. */
export const SHARE_ID: Record<Lang, string> = {
  en: "send-to-clients",
  fr: "envoyer-aux-clients",
};

export interface ShareCopy {
  /** The page to pass on, shown in full and copied by the button. */
  url: string;
  eyebrow: string;
  h2: string;
  text: string;
  urlLabel: string;
  email: string;
  copy: string;
  copied: string;
  subject: string;
  body: string;
  /** Hero buttons: to this block, and the trial. */
  heroShare: string;
  heroTrial: string;
}

export const SHARE_COPY: Record<Lang, ShareCopy> = {
  en: {
    url: `${SITE_URL}/ca`,
    eyebrow: "For your clients",
    h2: "Send this to your clients",
    text: "Copy the link, or open a short e-mail you can edit before you send it. It explains what to record during the year and how to invite you.",
    urlLabel: "Link for your clients",
    email: "Write the e-mail",
    copy: "Copy link",
    copied: "Link copied",
    subject: "Your receipts for tax season",
    body: `Hi,

To keep your receipts in order for your tax return, please try ReceiptOne: ${SITE_URL}/ca

1. Photograph, upload or forward your business receipts as you get them.
2. Record your business trips and, if you work from home, your home expenses.
3. In the web app, open My accountant and invite me. My access is free and read-only, and you can revoke it at any time.
4. At tax time, open Reports, check your Annual Tax Report and save it to your report history so I can see it.

ReceiptOne is free for ${TRIAL_DAYS} days, then it is a paid subscription. Please send the invite while your trial or subscription is active.

Thank you!`,
    heroShare: "Send this to your clients",
    heroTrial: `Start ${TRIAL_DAYS}-day free trial`,
  },
  fr: {
    url: `${SITE_URL}/fr`,
    eyebrow: "Pour vos clients",
    h2: "Envoyez ceci à vos clients",
    text: "Copiez le lien, ou ouvrez un court courriel que vous pouvez modifier avant de l'envoyer. Il explique quoi noter pendant l'année et comment vous inviter.",
    urlLabel: "Lien pour vos clients",
    email: "Rédiger le courriel",
    copy: "Copier le lien",
    copied: "Lien copié",
    subject: "Vos reçus pour la saison des impôts",
    body: `Bonjour,

Pour garder vos reçus en ordre en vue de votre déclaration, je vous invite à essayer ReceiptOne\u00a0: ${SITE_URL}/fr

1. Photographiez, téléversez ou transférez vos reçus d'entreprise à mesure que vous les recevez.
2. Enregistrez vos trajets d'affaires et, si vous travaillez à domicile, vos dépenses de logement.
3. Dans l'application Web, ouvrez Mon comptable et envoyez-moi une invitation. Mon accès est gratuit et en lecture seule, et vous pouvez le révoquer en tout temps.
4. Au moment des impôts, ouvrez Rapports, vérifiez votre rapport fiscal annuel et enregistrez-le dans l'historique des rapports pour que je puisse le voir.

ReceiptOne est gratuit pendant ${TRIAL_DAYS} jours, puis il faut un abonnement payant. Envoyez l'invitation pendant que votre essai ou votre abonnement est actif.

Merci!`,
    heroShare: "Envoyer à vos clients",
    heroTrial: `Commencer l'essai gratuit de ${TRIAL_DAYS} jours`,
  },
};

/** The e-mail template as a mailto: link, with no recipient. */
export function shareMailto(lang: Lang): string {
  const { subject, body } = SHARE_COPY[lang];
  return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
}

const price = (id: "week" | "month" | "year") => formatPrice(getPlan("ca", id));
const prix = (id: "week" | "month" | "year") => formatPriceFr(getPlan("ca", id));

const EN: IntegrationCopy = {
  breadcrumb: { home: "ReceiptOne Canada", homePath: "/ca", current: "Accountants" },
  eyebrow: "For accountants and bookkeepers",
  h1: "Get your clients' receipts organized before tax season",
  lead: "Ask your self-employed clients to keep their receipts, mileage and home office expenses in ReceiptOne. You open their T2125 report and receipt images with free, read-only access. There is no extra software for you to buy.",
  sections: [
    {
      id: "shoebox",
      h2: "The shoebox of receipts, every spring",
      blocks: [
        {
          type: "p",
          text: "You know the client. The receipts arrive in a bag, some have faded, a few are screenshots, and nobody wrote down which ones were for work. There is no mileage log, only a guess. You spend the first hours sorting paper and asking questions the client can no longer answer.",
        },
        {
          type: "p",
          text: "ReceiptOne moves that work to the day of the purchase. The client records each receipt when they get it, while they still know what it was for. By the time you prepare the return, the receipts have a date, a category and an image, and the amounts already sit on T2125 lines.",
        },
      ],
    },
    {
      id: "what-you-get",
      h2: "What you get with free accountant access",
      blocks: [
        {
          type: "ul",
          items: [
            "Your client's saved reports, each with the total paid, business expenses, recoverable tax (ITC and ITR), business mileage and home office expenses.",
            "The receipts in each report: date, merchant, category, business or personal type, total and photo or file.",
            "The report as a PDF or a CSV, or as a ZIP with the receipt photos.",
            "A receipt archive for any period up to 24 months: a ZIP of receipt photos and files with a CSV index, in folders by month or by category.",
            "All your clients under one login. Search the list by name or e-mail and open the client you need.",
          ],
        },
        {
          type: "p",
          text: "Access is read-only, so you cannot change or delete anything in a client's records. It is free, with no subscription, and it works in the ReceiptOne web app and mobile app. If you also track your own receipts, the same account switches between My receipts and Clients.",
        },
      ],
    },
    {
      id: "what-clients-do",
      h2: "What your client does during the year",
      blocks: [
        {
          type: "ul",
          items: [
            "Receipts: they photograph a receipt, upload an image or PDF, or forward an e-mailed receipt to their own ReceiptOne address. ReceiptOne reads the merchant, date, total and sales tax, and the client can correct anything.",
            "Mileage: the mobile app records trips by GPS once trip tracking is on, or they enter the start and end addresses. They mark each trip business or personal and enter the odometer readings for the year.",
            "Home office: they enter the size of the work space and the home's expenses, such as rent, utilities and insurance.",
          ],
        },
        {
          type: "p",
          text: "At tax time they check the Annual Tax Report and save it to their report history. That is when it appears in your list. A saved report keeps its figures, so if the client adds receipts later, ask them to rebuild it or save it again.",
        },
      ],
    },
    {
      id: "t2125-report",
      h2: "What lands in the T2125 report",
      blocks: [
        {
          type: "p",
          text: "The Annual Tax Report follows the parts and line numbers of CRA Form T2125, so you can compare it with your own working papers.",
        },
        {
          type: "ul",
          items: [
            "Part 4 expenses by line, with meals and entertainment at 50% on line 8523.",
            "GST/HST and QST: if the client is registered and has said so in Settings, input tax credits (ITC) and QST input tax refunds (ITR) are shown apart and the expenses are net of them. If not, the tax stays in the expense.",
            "Chart A for each vehicle: business and total kilometres, the business-use percentage from the odometer readings, the vehicle costs and the amount for line 9281.",
            "Part 7, business-use-of-home expenses, for line 9945.",
          ],
        },
        {
          type: "p",
          text: "Capital cost allowance (CCA) goes on line 9936. The client can enter the amounts, or list equipment and vehicles on the Assets page, which estimates CCA by class for them to use in the tax year. Recapture and terminal loss are shown there but not carried into the report, so check the CCA before you file.",
          link: {
            href: "/articles/capital-cost-allowance-self-employed-canada",
            label: "Read our guide to capital cost allowance",
          },
        },
        {
          type: "p",
          text: "Gross income appears if the client entered it. ReceiptOne does not decide whether an expense is deductible and does not file the return. That judgement stays with you.",
          link: {
            href: "/articles/t2125-form-guide-canada",
            label: "Read our line-by-line guide to Form T2125",
          },
        },
      ],
    },
    {
      id: "how-invites-work",
      h2: "How the invite works, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "Your client opens My accountant in the ReceiptOne web app and chooses Invite accountant.",
            "They choose what you see: receipt photos or not, business receipts only or all receipts, from which date, and until when.",
            "They send you the link or the 8-character code. If they entered your e-mail address, ReceiptOne e-mails you the invite.",
            "You open the link and sign in, or create a free account. You see who invited you and what they share.",
            "Choose Accept. The client now appears in your Clients list.",
          ],
        },
        {
          type: "p",
          text: "An invite works once and expires after 14 days. It has to come from the client: you cannot request access from your own account, so send them the message below to get started.",
        },
      ],
    },
    {
      id: "privacy-and-control",
      h2: "Your client stays in control",
      blocks: [
        {
          type: "ul",
          items: [
            "The client decides what is shared. Business receipts only is on by default, so personal receipts stay hidden unless they change it.",
            "They can change your access, set an end date or revoke it at any time. After that you no longer see their reports or receipts, and download links you already have stop working within 24 hours.",
            "They see an activity list: when you accepted, which reports you opened and what you downloaded.",
          ],
        },
      ],
    },
    {
      id: "accounting-software",
      h2: "If the books are in QuickBooks Online, Xero or FreshBooks",
      blocks: [
        {
          type: "p",
          text: "Your client can also connect their accounting software and send receipts there with the photo or PDF attached. Receipts go one way, from ReceiptOne to the books. Automatic sending is off until the client turns it on.",
          link: {
            href: "/ca/integrations",
            label: "See how the accounting integrations work",
          },
        },
      ],
    },
    {
      id: "limits",
      h2: "Good to know before you start",
      blocks: [
        {
          type: "ul",
          items: [
            "Sending an invite needs an active ReceiptOne trial or subscription on the client's side.",
            "A client can give access to up to three accountants at a time.",
            "If the client does not share receipt photos, you still see the reports, but not the images or the ZIP archives.",
            "The GST/HST return worksheet is not part of your view. The client can export it as a PDF or CSV and send it to you.",
          ],
        },
      ],
    },
  ],
  faq: {
    eyebrow: "FAQ",
    h2: "Questions from accountants",
    items: [
      {
        q: "Is ReceiptOne free for accountants?",
        a: "Yes. Accountant access is free, with no subscription. You create a free account or sign in to the one you have, and accept your client's invite.",
      },
      {
        q: "Can I see several clients under one login?",
        a: "Yes. Every client who invites you appears in one Clients list, which you can search by name or e-mail. Each client decides separately what you can see and until when.",
      },
      {
        q: "Can I edit my client's receipts or reports?",
        a: "No. Your access is read-only. If a category or an amount needs a correction, ask your client to change the receipt, then rebuild the report or save it again.",
      },
      {
        q: "How much does ReceiptOne cost my client?",
        a: `It is free for ${TRIAL_DAYS} days, with no credit card. After that your client subscribes through the App Store or Google Play: ${price("week")} a week, ${price("month")} a month or ${price("year")} a year. Every plan has the same features.`,
      },
      {
        q: "Do I lose access if my client's subscription ends?",
        a: "No. Access you already have continues until its end date or until your client revokes it. Your client needs an active trial or subscription to send a new invite.",
      },
      {
        q: "Where is my clients' data stored?",
        a: "In the United States, on Google Cloud and Firebase. Account, receipt and mileage records are in Iowa and South Carolina, receipt images and PDFs are in Cloud Storage in the United States, and our servers run in Iowa. Google's AI, which reads the receipts, may use other Google regions.",
      },
    ],
  },
  related: {
    label: "More from ReceiptOne",
    links: [
      { href: "/ca", label: "ReceiptOne for the self-employed in Canada" },
      { href: "/ca#pricing", label: "ReceiptOne plans and prices" },
      { href: "/faq#faq-accountant-access", label: "Accountant access in the Help Center" },
      { href: "/ca/integrations", label: "QuickBooks, Xero and FreshBooks integrations" },
    ],
  },
  cta: {
    h2: "Self-employed? Start with your own receipts",
    body: `Try ReceiptOne free for ${TRIAL_DAYS} days, then invite your accountant from the web app.`,
    button: `Start your ${TRIAL_DAYS}-day free trial`,
  },
};

const FR: IntegrationCopy = {
  breadcrumb: { home: "ReceiptOne Canada", homePath: "/fr", current: "Comptables" },
  eyebrow: "Pour les comptables et les teneurs de livres",
  h1: "Des reçus clients en ordre avant la saison des impôts",
  lead: "Demandez à vos clients travailleurs autonomes de garder leurs reçus, leur kilométrage et leurs dépenses de bureau à domicile dans ReceiptOne. Vous consultez leur rapport T2125 et leurs images de reçus grâce à un accès gratuit, en lecture seule. Vous n'avez aucun logiciel à acheter.",
  sections: [
    {
      id: "boite-a-chaussures",
      h2: "La boîte à chaussures pleine de reçus, chaque printemps",
      blocks: [
        {
          type: "p",
          text: "Vous connaissez ce client. Les reçus arrivent dans un sac, certains sont effacés, d'autres sont des captures d'écran, et personne n'a noté lesquels concernaient le travail. Il n'y a pas de registre de kilométrage, seulement une estimation. Vous passez les premières heures à trier du papier et à poser des questions auxquelles le client ne sait plus répondre.",
        },
        {
          type: "p",
          text: "ReceiptOne déplace ce travail au jour de l'achat. Le client enregistre chaque reçu quand il le reçoit, pendant qu'il sait encore à quoi il a servi. Quand vous préparez la déclaration, les reçus ont une date, une catégorie et une image, et les montants sont déjà sur les lignes du T2125.",
        },
      ],
    },
    {
      id: "ce-que-vous-obtenez",
      h2: "Ce que vous donne l'accès comptable gratuit",
      blocks: [
        {
          type: "ul",
          items: [
            "Les rapports enregistrés de votre client, chacun avec le total payé, les dépenses d'entreprise, les taxes récupérables (CTI et RTI), le kilométrage d'affaires et les dépenses de bureau à domicile.",
            "Les reçus de chaque rapport\u00a0: date, commerçant, catégorie, type entreprise ou personnel, total et photo ou fichier.",
            "Le rapport en PDF ou en CSV, ou en ZIP avec les photos des reçus.",
            "Une archive des reçus pour toute période de 24 mois au plus\u00a0: un ZIP des photos et fichiers avec un index CSV, en dossiers par mois ou par catégorie.",
            "Tous vos clients sous une seule connexion. Cherchez dans la liste par nom ou par courriel et ouvrez le client voulu.",
          ],
        },
        {
          type: "p",
          text: "L'accès est en lecture seule\u00a0: vous ne pouvez rien modifier ni supprimer dans les dossiers d'un client. Il est gratuit, sans abonnement, et fonctionne dans l'application Web et l'application mobile ReceiptOne. Si vous suivez aussi vos propres reçus, le même compte passe de Mes reçus à Clients.",
        },
      ],
    },
    {
      id: "ce-que-fait-le-client",
      h2: "Ce que fait votre client pendant l'année",
      blocks: [
        {
          type: "ul",
          items: [
            "Reçus\u00a0: il photographie un reçu, téléverse une image ou un PDF, ou transfère un reçu reçu par courriel à sa propre adresse ReceiptOne. ReceiptOne lit le commerçant, la date, le total et les taxes de vente, et le client peut tout corriger.",
            "Kilométrage\u00a0: l'application mobile enregistre les trajets par GPS une fois le suivi activé, ou le client entre les adresses de départ et d'arrivée. Il indique si chaque trajet est professionnel ou personnel et saisit les relevés d'odomètre de l'année.",
            "Bureau à domicile\u00a0: il entre la superficie de l'espace de travail et les dépenses du logement, comme le loyer, les services publics et l'assurance.",
          ],
        },
        {
          type: "p",
          text: "Au moment des impôts, il vérifie le rapport fiscal annuel et l'enregistre dans l'historique des rapports. C'est à ce moment qu'il apparaît dans votre liste. Un rapport enregistré conserve ses chiffres\u00a0: si le client ajoute des reçus par la suite, demandez-lui de le reconstruire ou de l'enregistrer de nouveau.",
        },
      ],
    },
    {
      id: "rapport-t2125",
      h2: "Ce que contient le rapport T2125",
      blocks: [
        {
          type: "p",
          text: "Le rapport fiscal annuel suit les parties et les numéros de ligne du formulaire T2125 de l'ARC. Vous pouvez donc le comparer à vos propres documents de travail.",
        },
        {
          type: "ul",
          items: [
            "Les dépenses de la partie 4 par ligne, avec les repas et frais de représentation à 50\u00a0% à la ligne 8523.",
            "TPS/TVH et TVQ\u00a0: si le client est inscrit et l'a indiqué dans Paramètres, les crédits de taxe sur les intrants (CTI) et les remboursements de la taxe sur les intrants (RTI) sont présentés à part et les dépenses en sont réduites. Sinon, la taxe reste dans la dépense.",
            "Le Tableau A pour chaque véhicule\u00a0: kilomètres d'affaires et kilomètres totaux, pourcentage d'utilisation professionnelle selon l'odomètre, frais du véhicule et montant de la ligne 9281.",
            "La partie 7, frais d'utilisation de la résidence aux fins de l'entreprise, pour la ligne 9945.",
          ],
        },
        {
          type: "p",
          text: "La déduction pour amortissement (DPA) va à la ligne 9936. Le client peut saisir les montants, ou inscrire son équipement et ses véhicules à la page Immobilisations, qui estime la DPA par catégorie pour qu'il l'utilise dans l'année d'imposition. La récupération et la perte finale y sont affichées, mais ne sont pas reportées dans le rapport\u00a0: vérifiez donc la DPA avant de produire la déclaration.",
          link: {
            href: "/fr/articles/deduction-pour-amortissement-travailleur-autonome",
            label: "Lire notre guide sur la déduction pour amortissement",
          },
        },
        {
          type: "p",
          text: "Le revenu brut y figure si le client l'a saisi. ReceiptOne ne décide pas si une dépense est déductible et ne produit pas la déclaration. Ce jugement vous revient.",
          link: {
            href: "/fr/articles/guide-formulaire-t2125",
            label: "Lire notre guide du formulaire T2125, ligne par ligne",
          },
        },
      ],
    },
    {
      id: "fonctionnement-invitation",
      h2: "Comment fonctionne l'invitation, étape par étape",
      blocks: [
        {
          type: "ol",
          items: [
            "Votre client ouvre Mon comptable dans l'application Web ReceiptOne et choisit Inviter un comptable.",
            "Il choisit ce que vous voyez\u00a0: les photos de reçus ou non, les reçus d'entreprise seulement ou tous les reçus, à partir de quelle date et jusqu'à quand.",
            "Il vous envoie le lien ou le code de 8 caractères. S'il a saisi votre adresse courriel, ReceiptOne vous envoie l'invitation par courriel.",
            "Vous ouvrez le lien et vous connectez, ou créez un compte gratuit. Vous voyez qui vous invite et ce qui est partagé.",
            "Acceptez l'invitation. Le client apparaît maintenant dans votre liste Clients.",
          ],
        },
        {
          type: "p",
          text: "Une invitation ne sert qu'une fois et expire après 14 jours. Elle doit venir du client\u00a0: vous ne pouvez pas demander l'accès à partir de votre compte. Envoyez-lui donc le message ci-dessous pour commencer.",
        },
      ],
    },
    {
      id: "confidentialite-et-controle",
      h2: "Votre client garde le contrôle",
      blocks: [
        {
          type: "ul",
          items: [
            "Le client décide de ce qui est partagé. L'option Reçus d'entreprise seulement est activée par défaut\u00a0: les reçus personnels restent masqués, sauf s'il la désactive.",
            "Il peut modifier votre accès, fixer une date de fin ou le révoquer en tout temps. Vous ne voyez alors plus ses rapports ni ses reçus, et les liens de téléchargement que vous avez déjà cessent de fonctionner dans les 24 heures.",
            "Il voit une liste d'activité\u00a0: quand vous avez accepté, quels rapports vous avez consultés et ce que vous avez téléchargé.",
          ],
        },
      ],
    },
    {
      id: "logiciel-comptable",
      h2: "Si les livres sont dans QuickBooks Online, Xero ou FreshBooks",
      blocks: [
        {
          type: "p",
          text: "Votre client peut aussi connecter son logiciel comptable et y envoyer ses reçus avec la photo ou le PDF joint. Les reçus vont dans un seul sens, de ReceiptOne vers les livres. L'envoi automatique reste désactivé tant que le client ne l'active pas.",
          link: {
            href: "/fr/integrations",
            label: "Voir comment fonctionnent les intégrations comptables",
          },
        },
      ],
    },
    {
      id: "limites",
      h2: "Bon à savoir avant de commencer",
      blocks: [
        {
          type: "ul",
          items: [
            "Pour envoyer une invitation, le client doit avoir un essai ou un abonnement ReceiptOne actif.",
            "Un client peut donner accès à trois comptables au maximum en même temps.",
            "Si le client ne partage pas les photos de reçus, vous voyez quand même les rapports, mais pas les images ni les archives ZIP.",
            "La feuille de travail de déclaration de TPS/TVH ne fait pas partie de votre vue. Le client peut l'exporter en PDF ou en CSV et vous l'envoyer.",
          ],
        },
      ],
    },
  ],
  faq: {
    eyebrow: "FAQ",
    h2: "Questions des comptables",
    items: [
      {
        q: "ReceiptOne est-il gratuit pour les comptables?",
        a: "Oui. L'accès comptable est gratuit, sans abonnement. Vous créez un compte gratuit ou vous connectez au vôtre, puis vous acceptez l'invitation de votre client.",
      },
      {
        q: "Puis-je voir plusieurs clients avec une seule connexion?",
        a: "Oui. Chaque client qui vous invite apparaît dans une même liste Clients, où vous pouvez chercher par nom ou par courriel. Chacun décide séparément de ce que vous voyez et jusqu'à quand.",
      },
      {
        q: "Puis-je modifier les reçus ou les rapports de mon client?",
        a: "Non. Votre accès est en lecture seule. Si une catégorie ou un montant doit être corrigé, demandez à votre client de modifier le reçu, puis de reconstruire le rapport ou de l'enregistrer de nouveau.",
      },
      {
        q: "Combien ReceiptOne coûte-t-il à mon client?",
        a: `C'est gratuit pendant ${TRIAL_DAYS} jours, sans carte de crédit. Ensuite, votre client s'abonne dans l'App Store ou Google Play\u00a0: ${prix("week")} par semaine, ${prix("month")} par mois ou ${prix("year")} par année. Tous les forfaits offrent les mêmes fonctions.`,
      },
      {
        q: "Est-ce que je perds l'accès si l'abonnement de mon client prend fin?",
        a: "Non. L'accès que vous avez déjà se poursuit jusqu'à sa date de fin ou jusqu'à ce que votre client le révoque. Votre client doit avoir un essai ou un abonnement actif pour envoyer une nouvelle invitation.",
      },
      {
        q: "Où sont stockées les données de mes clients?",
        a: "Aux États-Unis, sur Google Cloud et Firebase. Les dossiers de compte, de reçus et de kilométrage sont en Iowa et en Caroline du Sud, les images et PDF de reçus dans Cloud Storage aux États-Unis, et nos serveurs sont en Iowa. L'IA de Google, qui lit les reçus, peut utiliser d'autres régions de Google.",
      },
    ],
  },
  related: {
    label: "Ailleurs sur ReceiptOne",
    links: [
      { href: "/fr", label: "ReceiptOne pour les travailleurs autonomes du Canada" },
      { href: "/fr#pricing", label: "Forfaits et tarifs de ReceiptOne" },
      { href: "/fr/faq#faq-accountant-access", label: "L'accès comptable dans le Centre d'aide" },
      { href: "/fr/integrations", label: "Intégrations QuickBooks, Xero et FreshBooks" },
    ],
  },
  cta: {
    h2: "Travailleur autonome? Commencez par vos propres reçus",
    body: `Essayez ReceiptOne gratuitement pendant ${TRIAL_DAYS} jours, puis invitez votre comptable à partir de l'application Web.`,
    button: `Commencer l'essai gratuit de ${TRIAL_DAYS} jours`,
  },
};

export const ACCOUNTANTS_COPY: Record<Lang, IntegrationCopy> = { en: EN, fr: FR };
