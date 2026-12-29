/**
 * Editorial corrections to the portal's roadmap for the marketing site.
 *
 * The items come from the portal (`listRoadmapItems`, Firestore), which this
 * site only reads. This overlay fixes what the public pages say about them:
 *   - Plaid is not live, so its stale "done" mark becomes "planned";
 *   - the three accounting integrations are one entry;
 *   - "Assets" and vehicle expenses are described in plain words;
 *   - features the portal's list does not carry yet are added.
 * Months for the added entries are when each feature first reached the
 * portal's production deployment (dev_main history, checked 2026-12-29).
 *
 * Pure, like roadmap.ts. Applied once, after the fetch (roadmap-fetch.ts).
 */
import type { RoadmapItem } from "./roadmap.ts";

type Text = Pick<RoadmapItem, "title" | "description" | "titleFr" | "descriptionFr">;

/** The entry the home pages' "New" pill announces, and its anchor on /roadmap. */
export const NEW_LOOK_KEY = "webAppNewLook";

/** Plaid was marked done on this date by mistake; a later date is a real launch. */
const PLAID_STALE_DONE = "2026-12-04";

const PLAID: Text = {
  title: "Automatic bank connection",
  description: "Import transactions from your bank instead of uploading statements by hand.",
  titleFr: "Connexion bancaire automatique",
  descriptionFr:
    "Importez les opérations de votre banque au lieu de téléverser vos relevés à la main.",
};

const ACCOUNTING_KEYS = ["quickbooks", "xero", "freshbooks"];
const ACCOUNTING: Text = {
  title: "Receipts to QuickBooks, Xero and FreshBooks",
  description: "Send receipts to your books with the file attached.",
  titleFr: "Vos reçus vers QuickBooks, Xero et FreshBooks",
  descriptionFr: "Envoyez vos reçus dans votre comptabilité, avec le fichier joint.",
};

const REWORDED: Record<string, Text> = {
  assetsModule: {
    title: "Equipment and depreciation",
    description: "List equipment and vehicles, and get an estimate of the CCA by class.",
    titleFr: "Équipement et amortissement",
    descriptionFr:
      "Inscrivez votre équipement et vos véhicules, et obtenez une estimation de la DPA par catégorie.",
  },
  vehicleExpenses: {
    title: "Vehicle expenses",
    description: "Fuel, repairs and maintenance for each of your vehicles.",
    titleFr: "Dépenses de véhicule",
    descriptionFr: "Carburant, réparations et entretien pour chacun de vos véhicules.",
  },
};

const added = (itemKey: string, order: number, doneAt: string, text: Text): RoadmapItem => ({
  id: `landing-${itemKey}`,
  itemKey,
  section: "landing",
  order,
  status: "done",
  ...text,
  doneAt,
  region: null,
});

/** Shipped features the portal's list does not carry. Skipped once it sends the same key. */
const ADDED: readonly RoadmapItem[] = [
  added(NEW_LOOK_KEY, 1, "2026-12-29T12:00:00.000Z", {
    title: "A new look for the web app",
    description: "Clearer cards and simpler tables, in light and dark.",
    titleFr: "Une nouvelle allure pour l'application web",
    descriptionFr: "Des cartes plus claires et des tableaux plus simples, en mode clair et sombre.",
  }),
  added("expenseAlerts", 2, "2026-12-27T12:00:00.000Z", {
    title: "Expense alerts",
    description: "Possible duplicates, and receipts with a missing total or tax.",
    titleFr: "Alertes de dépenses",
    descriptionFr: "Les doublons possibles et les reçus dont le total ou la taxe manque.",
  }),
  added("gstReturnWorksheet", 3, "2026-11-01T12:00:00.000Z", {
    title: "GST/HST return worksheet",
    description: "Your input tax credits come from your receipts. You add your sales and file.",
    titleFr: "Feuille de travail de déclaration de TPS/TVH",
    descriptionFr:
      "Vos crédits de taxe sur les intrants viennent de vos reçus. Vous ajoutez vos ventes et produisez la déclaration.",
  }),
  added("taxCalendar", 4, "2026-11-01T12:00:00.000Z", {
    title: "Tax calendar",
    description: "Your CRA deadlines for the next 12 months, with reminders on your phone.",
    titleFr: "Calendrier fiscal",
    descriptionFr:
      "Vos échéances de l'ARC pour les 12 prochains mois, avec des rappels sur votre téléphone.",
  }),
  added("accountantAccess", 5, "2026-11-01T12:00:00.000Z", {
    title: "Free access for your accountant",
    description: "Read-only access to your reports and receipt photos.",
    titleFr: "Accès gratuit pour votre comptable",
    descriptionFr: "Un accès en lecture seule à vos rapports et aux photos de vos reçus.",
  }),
];

/** The pill's own wording, shorter than the entry's title. */
export const NEW_LOOK_PILL = {
  en: "The web app has a new look",
  fr: "L'application web fait peau neuve",
} as const;

/** id of a roadmap entry's card, for #links from the home pages. */
export const roadmapAnchor = (itemKey: string) => `update-${itemKey}`;

export function applyRoadmapEditorial(items: readonly RoadmapItem[]): RoadmapItem[] {
  const out: RoadmapItem[] = [];
  // One accounting entry, in the month and place of the first of the three.
  const accounting = items
    .filter((i) => ACCOUNTING_KEYS.includes(i.itemKey) && i.status === "done" && i.doneAt)
    .sort((a, b) => Date.parse(a.doneAt!) - Date.parse(b.doneAt!));
  for (const item of items) {
    if (accounting.length > 1 && accounting.includes(item)) {
      if (item === accounting[0]) out.push({ ...item, ...ACCOUNTING });
      continue;
    }
    if (item.itemKey === "plaid") {
      const stale = item.doneAt?.startsWith(PLAID_STALE_DONE);
      if (stale) out.push({ ...item, ...PLAID, status: "planned", doneAt: null });
      else out.push(item.status === "done" ? item : { ...item, ...PLAID });
      continue;
    }
    out.push(REWORDED[item.itemKey] ? { ...item, ...REWORDED[item.itemKey] } : item);
  }
  const keys = new Set(items.map((i) => i.itemKey));
  return [...out, ...ADDED.filter((a) => !keys.has(a.itemKey))];
}
