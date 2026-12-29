/**
 * Copy for the tax-deadlines page (/ca/tax-deadlines, /fr/echeances-fiscales).
 * Every year in it is computed from "today" (src/lib/tax-deadlines.ts), and
 * every statement comes from the CRA rules listed there -- nothing else.
 * The one exception is PROPOSED_MAY_15: a proposal with fixed years.
 * The FAQ strings feed both the visible FAQ and the FAQPage JSON-LD, so the
 * two can never differ.
 *
 * No React imports -- pure data, so the route head and tests can use it.
 */
import type { Lang } from "@/lib/locales";
import { appUrl } from "@/lib/external";
import { TRIAL_DAYS } from "@/lib/pricing";
import {
  currentFilingYear,
  formatLongDate,
  getCraDeadlinesNext12Months,
} from "@/lib/tax-deadlines";

export const TAX_DEADLINES_PATH: Record<Lang, "/ca/tax-deadlines" | "/fr/echeances-fiscales"> = {
  en: "/ca/tax-deadlines",
  fr: "/fr/echeances-fiscales",
};

export const TAX_DEADLINES_SEO: Record<Lang, { title: string; description: string }> = {
  en: {
    title: "Self-Employed Tax Deadlines in Canada: CRA & GST/HST Dates",
    description:
      "Every CRA deadline for self-employed Canadians in one place: instalments, the April 30 balance, the June 15 return and GST/HST due dates. Updated automatically.",
  },
  fr: {
    title: "Échéances fiscales des travailleurs autonomes au Canada",
    description:
      "Toutes les échéances de l'ARC pour les travailleurs autonomes\u00a0: acomptes provisionnels, solde du 30 avril, déclaration du 15 juin et TPS/TVH.",
  },
};

export const SOURCES: Record<Lang, { label: string; url: string }[]> = {
  en: [
    {
      label: "Income tax instalment due dates",
      url: "https://www.canada.ca/en/revenue-agency/services/payments-cra/individual-payments/income-tax-instalments/due-dates.html",
    },
    {
      label: "GST/HST reporting requirements and deadlines",
      url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/file-gst-hst-return/reporting-requirements-deadlines.html",
    },
    {
      label: "CRA public holidays",
      url: "https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html",
    },
  ],
  fr: [
    {
      label: "Dates limites des acomptes provisionnels d'impôt",
      url: "https://www.canada.ca/fr/agence-revenu/services/paiements/paiements-arc/paiements-particuliers/impots-acomptes-provisionnels/dates-limites.html",
    },
    {
      label: "Exigences et dates limites en matière de déclaration de TPS/TVH",
      url: "https://www.canada.ca/fr/agence-revenu/services/impot/entreprises/sujets/tps-tvh-entreprises/produire-declaration-tps-tvh/exigences-dates-limites-matiere-declaration.html",
    },
    {
      label: "Jours fériés de l'ARC",
      url: "https://www.canada.ca/fr/agence-revenu/services/impot/jours-feries.html",
    },
  ],
};

export interface ProposedChange {
  label: string;
  heading: string;
  text: string;
  current: string;
  link: { label: string; url: string };
  /** Last item of the visible FAQ and of the FAQPage JSON-LD. */
  faq: { q: string; a: string };
}

/**
 * Budget 2026 proposal: one May 15 filing and balance-due date for individuals,
 * for the 2027 and later tax years. Its years are fixed on purpose: they belong
 * to the proposal, not to "today". Review when it becomes law or is dropped,
 * and at the latest after June 15, 2027, when the 2026 return is no longer due.
 * Sources: the release linked below and
 * https://budget.canada.ca/2026/report-rapport/tm-mf-en.html
 */
export const PROPOSED_MAY_15: Record<Lang, ProposedChange> = {
  en: {
    label: "Proposed, not law yet",
    heading: "Will the tax deadline move to May 15?",
    text: "The federal government proposes one date, May 15, for individuals to both file their income tax return and pay any balance owing. That includes self-employed people, who now pay by April 30 and file by June 15. It would start with the 2027 tax year, so the first May 15 deadline would be in 2028.",
    current:
      "Nothing changes for your 2026 return: pay by April 30, 2027 and file by June 15, 2027 if you are self-employed.",
    link: {
      label: "Read the Department of Finance release (December 22, 2026)",
      url: "https://www.canada.ca/en/department-finance/news/2026/12/government-consults-canadians-on-budget-2026-tax-measures.html",
    },
    faq: {
      q: "Is there a new May 15 tax deadline in Canada?",
      a: "Not yet: the federal government proposes May 15 as the single date for individuals to file their income tax return and pay any balance owing, starting with the 2027 tax year, so the first May 15 deadline would be in 2028. It is not law yet, and your 2026 return keeps the current dates: pay by April 30, 2027 and file by June 15, 2027 if you are self-employed.",
    },
  },
  fr: {
    label: "Proposition, pas encore une loi",
    heading: "La date limite d'impôt passera-t-elle au 15 mai?",
    text: "Le gouvernement fédéral propose une seule date, le 15 mai, pour que les particuliers produisent leur déclaration de revenus et paient leur solde. Cela comprend les travailleurs autonomes, qui paient actuellement au plus tard le 30 avril et produisent leur déclaration au plus tard le 15 juin. La mesure s'appliquerait à compter de l'année d'imposition 2027; la première échéance du 15 mai serait donc en 2028.",
    current:
      "Rien ne change pour votre déclaration de 2026\u00a0: payez au plus tard le 30 avril 2027 et produisez-la au plus tard le 15 juin 2027 si vous êtes travailleur autonome.",
    link: {
      label: "Lire le communiqué du ministère des Finances (22 décembre 2026)",
      url: "https://www.canada.ca/fr/ministere-finances/nouvelles/2026/12/le-gouvernement-consulte-la-population-canadienne-sur-les-mesures-fiscales-du-budget-de-2026.html",
    },
    faq: {
      q: "Y a-t-il une nouvelle date limite d'impôt le 15 mai au Canada?",
      a: "Pas encore\u00a0: le gouvernement fédéral propose le 15 mai comme date unique pour que les particuliers produisent leur déclaration de revenus et paient leur solde, à compter de l'année d'imposition 2027; la première échéance du 15 mai serait donc en 2028. Ce n'est pas encore une loi, et votre déclaration de 2026 garde les dates actuelles\u00a0: payez au plus tard le 30 avril 2027 et produisez-la au plus tard le 15 juin 2027 si vous êtes travailleur autonome.",
    },
  },
};

/** The trial CTA, with the site's UTM pattern (see RoadmapPage's IDEAS_URL). */
export function ctaHref(lang: Lang): string {
  return `${appUrl("/signup")}?utm_source=landing&utm_medium=tax-deadlines&utm_campaign=tax-deadlines&utm_content=${lang}`;
}

export interface PageCopy {
  eyebrow: string;
  h1: string;
  lead: string;
  proposed: ProposedChange;
  next12: { eyebrow: string; h2: string; date: string; what: string; who: string };
  rules: {
    eyebrow: string;
    h2: string;
    /** `link` renders as one closing sentence: "{before} {label}." -- an article link. */
    blocks: {
      h3: string;
      paragraphs: string[];
      link?: { before: string; label: string; slug: string };
    }[];
  };
  faq: { eyebrow: string; h2: string; items: { q: string; a: string }[] };
  cta: { h2: string; body: string; button: string };
  disclaimer: string;
  sourcesLabel: string;
  newTab: string;
  breadcrumb: { name: string; path: string }[];
}

/** All page copy for `lang`, with years computed from `today` (YYYY-MM-DD). */
export function taxDeadlinesCopy(lang: Lang, today: string): PageCopy {
  const F = currentFilingYear(today); // filing season; returns are for F - 1
  const T = F - 1;
  const d = (m: number, day: number, y: number) =>
    formatLongDate(`${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`, lang);
  // Weekend example: the first shifted deadline in the next 12 months, if any.
  const shifted = getCraDeadlinesNext12Months(today).find((r) => r.shifted);

  if (lang === "fr") {
    const weekendExample = shifted
      ? ` Par exemple, le ${formatLongDate(shifted.officialDate, "fr", true)} tombe une fin de semaine\u00a0: un paiement ou une déclaration est donc à temps jusqu'au ${formatLongDate(shifted.effectiveDate, "fr", true)}.`
      : "";
    return {
      eyebrow: "Échéances fiscales",
      h1: "Les échéances fiscales des travailleurs autonomes au Canada",
      lead: "Toutes les dates limites de l'ARC des 12 prochains mois\u00a0: acomptes provisionnels, solde du 30 avril, déclaration du 15 juin et TPS/TVH. Les dates sont calculées à partir des règles de l'ARC et reportées au lundi lorsqu'elles tombent une fin de semaine.",
      proposed: PROPOSED_MAY_15.fr,
      next12: {
        eyebrow: "Calendrier",
        h2: "Les 12 prochains mois",
        date: "Date",
        what: "Échéance",
        who: "Pour qui",
      },
      rules: {
        eyebrow: "Les règles",
        h2: "Comment fonctionnent les échéances",
        blocks: [
          {
            h3: "Impôt sur le revenu",
            paragraphs: [
              `Vous devez verser des acomptes provisionnels d'impôt si votre impôt net à payer dépasse 3 000\u00a0$ (1 800\u00a0$ au Québec) pour l'année en cours et pour l'une des deux années précédentes. Pour ${F}, ils sont dus le ${d(3, 15, F)}, le ${d(6, 15, F)}, le ${d(9, 15, F)} et le ${d(12, 15, F)}.`,
              `Le solde d'impôt de ${T} doit être payé au plus tard le ${d(4, 30, F)}.`,
              `Si vous êtes travailleur autonome, votre déclaration T1 de ${T} doit être produite au plus tard le ${d(6, 15, F)}. Cette date vise la production de la déclaration\u00a0: le solde reste dû le ${d(4, 30, F)}.`,
            ],
          },
          {
            h3: "TPS/TVH\u00a0: déclarants annuels",
            paragraphs: [
              `Si vous êtes un particulier qui a un revenu d'entreprise et un exercice se terminant le 31 décembre, et que vous produisez vos déclarations de TPS/TVH annuellement, votre paiement de ${T} est dû au plus tard le ${d(4, 30, F)} et votre déclaration, au plus tard le ${d(6, 15, F)}.`,
            ],
          },
          {
            h3: "TPS/TVH\u00a0: déclarants trimestriels et acomptes provisionnels",
            paragraphs: [
              `Les déclarants trimestriels (trimestres civils) produisent leur déclaration et paient un mois après la fin de chaque trimestre. Pour ${F}\u00a0: le ${d(4, 30, F)} (1er trimestre), le ${d(7, 31, F)} (2e trimestre), le ${d(10, 31, F)} (3e trimestre) et le ${d(1, 31, F + 1)} (4e trimestre).`,
              "Les déclarants annuels dont la taxe nette était de 3 000\u00a0$ ou plus versent des acomptes provisionnels de TPS/TVH aux quatre mêmes dates.",
              "L'ARC attribue par défaut la production annuelle lorsque vos fournitures taxables annuelles sont de 1,5 million de dollars ou moins; la production trimestrielle est une option que vous pouvez choisir.",
            ],
          },
          {
            h3: "TPS/TVH\u00a0: déclarants mensuels",
            paragraphs: [
              "Les déclarants mensuels produisent leur déclaration et paient un mois après la fin de chaque mois.",
            ],
          },
          {
            h3: "Pour les sociétés",
            paragraphs: [
              "La déclaration T2 d'une société doit être produite dans les six mois suivant la fin de son exercice.",
            ],
          },
          {
            h3: "Fins de semaine",
            paragraphs: [
              `Si une date d'échéance tombe un samedi ou un dimanche, un paiement ou une déclaration est à temps s'il est reçu le lundi suivant.${weekendExample}`,
            ],
          },
        ],
      },
      faq: {
        eyebrow: "FAQ",
        h2: "Questions fréquentes",
        items: [
          {
            q: "Quelle est la date limite de production pour les travailleurs autonomes au Canada?",
            a: `Si vous êtes travailleur autonome, votre déclaration de revenus de ${T} doit être produite au plus tard le ${d(6, 15, F)}. Le solde dû pour ${T} doit toutefois être payé plus tôt, au plus tard le ${d(4, 30, F)}.`,
          },
          {
            q: "Dois-je payer au plus tard le 15 juin ou le 30 avril?",
            a: `Au plus tard le 30 avril. La date du 15 juin vise la production de la déclaration des travailleurs autonomes; le solde dû pour ${T} doit être payé au plus tard le ${d(4, 30, F)}.`,
          },
          {
            q: "Quand dois-je payer la TPS/TVH si je produis une déclaration annuelle?",
            a: `Si vous êtes un particulier qui a un revenu d'entreprise et un exercice se terminant le 31 décembre, votre paiement de TPS/TVH de ${T} est dû au plus tard le ${d(4, 30, F)} et votre déclaration, au plus tard le ${d(6, 15, F)}. Si votre taxe nette était de 3 000\u00a0$ ou plus, vous versez aussi des acomptes provisionnels de TPS/TVH le 30 avril, le 31 juillet, le 31 octobre et le 31 janvier.`,
          },
          {
            q: "Quand les déclarations trimestrielles de TPS/TVH sont-elles dues?",
            a: "Un mois après la fin de chaque trimestre civil\u00a0: le 30 avril, le 31 juillet, le 31 octobre et le 31 janvier de l'année suivante. Vous produisez la déclaration et payez à la même date.",
          },
          {
            q: "Que se passe-t-il si une date limite tombe une fin de semaine?",
            a: "Si une date d'échéance tombe un samedi ou un dimanche, votre paiement ou votre déclaration est à temps si l'ARC le reçoit au plus tard le lundi suivant.",
          },
          PROPOSED_MAY_15.fr.faq,
        ],
      },
      cta: {
        h2: "Prêt pour des reçus mieux organisés et une période des impôts plus simple?",
        body: `Commencez votre essai gratuit de ${TRIAL_DAYS} jours et gardez vos reçus, votre kilométrage et vos rapports de dépenses au même endroit.`,
        button: `Commencer l'essai gratuit de ${TRIAL_DAYS} jours`,
      },
      disclaimer:
        "Cette page fournit des renseignements généraux et non des conseils fiscaux. Vos propres dates d'échéance figurent dans votre compte de l'ARC.",
      sourcesLabel: "Sources (canada.ca) :",
      newTab: "(s'ouvre dans un nouvel onglet)",
      breadcrumb: [
        { name: "Accueil", path: "/fr" },
        { name: "Échéances fiscales", path: "/fr/echeances-fiscales" },
      ],
    };
  }

  const weekendExample = shifted
    ? ` For example, ${formatLongDate(shifted.officialDate, "en", true)} falls on a weekend, so a payment or return is on time until ${formatLongDate(shifted.effectiveDate, "en", true)}.`
    : "";
  return {
    eyebrow: "Tax deadlines",
    h1: "Tax deadlines for self-employed Canadians",
    lead: "Every CRA due date for the next 12 months: income tax instalments, the April 30 balance, the June 15 return and GST/HST. Dates are computed from the CRA's rules and move to Monday when they fall on a weekend.",
    proposed: PROPOSED_MAY_15.en,
    next12: {
      eyebrow: "Calendar",
      h2: "Next 12 months",
      date: "Date",
      what: "Deadline",
      who: "Who it applies to",
    },
    rules: {
      eyebrow: "The rules",
      h2: "How the deadlines work",
      blocks: [
        {
          h3: "Income tax",
          paragraphs: [
            `You must pay income tax instalments if your net tax owing is more than $3,000 ($1,800 in Quebec) in the current year and in either of the two previous years. For ${F}, they are due ${d(3, 15, F)}, ${d(6, 15, F)}, ${d(9, 15, F)} and ${d(12, 15, F)}.`,
            `Your ${T} income tax balance owing is due ${d(4, 30, F)}.`,
            `If you are self-employed, your ${T} T1 return is due ${d(6, 15, F)}. That date is for filing only: the balance is still due ${d(4, 30, F)}.`,
          ],
        },
        {
          h3: "GST/HST: annual filers",
          paragraphs: [
            `If you are an individual with business income and a December 31 fiscal year-end and you file GST/HST annually, your ${T} payment is due ${d(4, 30, F)} and your return is due ${d(6, 15, F)}.`,
          ],
          link: {
            before: "For the rate to charge in each province, see",
            label: "our guide to GST, HST, PST and QST by province",
            slug: "sales-tax-by-province-self-employed-canada",
          },
        },
        {
          h3: "GST/HST: quarterly filers and instalments",
          paragraphs: [
            `Quarterly filers (calendar quarters) file and pay one month after each quarter. For ${F}: ${d(4, 30, F)} (Q1), ${d(7, 31, F)} (Q2), ${d(10, 31, F)} (Q3) and ${d(1, 31, F + 1)} (Q4).`,
            "Annual filers whose net tax was $3,000 or more pay GST/HST instalments on the same four dates.",
            "The CRA assigns annual reporting by default when your annual taxable supplies are $1.5 million or less; quarterly reporting is an option you can elect.",
          ],
        },
        {
          h3: "GST/HST: monthly filers",
          paragraphs: ["Monthly filers file and pay one month after the end of each month."],
        },
        {
          h3: "For corporations",
          paragraphs: [
            "A corporation's T2 return is due within six months after the end of its fiscal year.",
          ],
        },
        {
          h3: "Weekends",
          paragraphs: [
            `If a due date falls on a Saturday or Sunday, a payment or return is on time if it is received the next Monday.${weekendExample}`,
          ],
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      h2: "Frequently asked questions",
      items: [
        {
          q: "When is the self-employed tax deadline in Canada?",
          a: `If you are self-employed, your ${T} income tax return is due ${d(6, 15, F)}. Any balance owing for ${T} is due earlier, on ${d(4, 30, F)}.`,
        },
        {
          q: "Do I have to pay by June 15 or April 30?",
          a: `By April 30. June 15 is the deadline for filing the self-employed return; the ${T} balance owing is due ${d(4, 30, F)}.`,
        },
        {
          q: "When is GST/HST due if I file annually?",
          a: `If you are an individual with business income and a December 31 fiscal year-end, your ${T} GST/HST payment is due ${d(4, 30, F)} and your return is due ${d(6, 15, F)}. If your net tax was $3,000 or more, you also pay GST/HST instalments on April 30, July 31, October 31 and January 31.`,
        },
        {
          q: "When are GST/HST quarterly returns due?",
          a: "One month after each calendar quarter ends: April 30, July 31, October 31 and January 31 of the following year. You file and pay by the same date.",
        },
        {
          q: "What if a deadline falls on a weekend?",
          a: "If a due date falls on a Saturday or Sunday, your payment or return is on time if the CRA receives it by the following Monday.",
        },
        PROPOSED_MAY_15.en.faq,
      ],
    },
    cta: {
      h2: "Ready for cleaner receipts and easier tax time?",
      body: `Start your ${TRIAL_DAYS}-day free trial and keep receipts, mileage, and expense reports organized in one place.`,
      button: `Start ${TRIAL_DAYS}-day free trial`,
    },
    disclaimer:
      "This page is general information, not tax advice. Your own due dates are in your CRA account.",
    sourcesLabel: "Sources (canada.ca):",
    newTab: "(opens in a new tab)",
    breadcrumb: [
      { name: "Home", path: "/ca" },
      { name: "Tax deadlines", path: "/ca/tax-deadlines" },
    ],
  };
}
