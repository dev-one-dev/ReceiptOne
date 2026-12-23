import { Fragment } from "react";
import { ScanLine, Layers, FileDown, type LucideIcon } from "lucide-react";
import { InternalLink } from "@/components/site/IntegrationPage";
import { useLang } from "@/lib/use-lang";

type Region = "ca" | "us";

/** Plain text, or text with internal links in it. */
type Description = string | readonly (string | { text: string; href: string })[];
type Step = { icon: LucideIcon; title: string; description: Description };

/*
 * The CA/FR claims were checked against the web portal on dev_main (2026-12-22):
 *   Categories  src/lib/receiptCategories.ts (CA_CATEGORY_LINES: each category's T2125 line)
 *   Taxes       src/lib/regionTax.ts (GST, HST, QST, PST by province)
 *   Review      src/lib/receipts/inboxRules.ts (needs review, duplicates; not saved until checked)
 *   Report      src/lib/reports/pdf/pdfModel.ts, csv/snapshotCsvFigures.ts (Part 4, Part 7, Chart A)
 *   E-mail      functions/src/reports/sendTaxReport.ts (the PDF only, never the CSV)
 *   Accountant  accountantGrants in firestore.rules (read-only)
 *   Apps        functions/src/quickbooks, xero, freshbooks (syncReceipt.ts)
 */
const CA_STEPS: readonly Step[] = [
  {
    icon: ScanLine,
    title: "Snap your receipts",
    description:
      "Photograph any receipt, upload an image or PDF, or forward an email receipt to your own ReceiptOne address. Paper and digital receipts, all in one place.",
  },
  {
    icon: Layers,
    title: "Check and categorize",
    description: [
      "ReceiptOne reads the merchant, amount, date and tax, and files each expense under its ",
      { text: "T2125 line", href: "/articles/t2125-form-guide-canada" },
      ". GST/HST, QST and PST are tracked by province. Review anything flagged before it's saved.",
    ],
  },
  {
    icon: FileDown,
    title: "Export CRA-ready reports",
    description: [
      "Get a line-by-line T2125 report with your mileage and home office included, as PDF or CSV. Email the PDF to your accountant, give them ",
      { text: "read-only access", href: "/ca/accountants" },
      ", or send receipts to ",
      { text: "QuickBooks, Xero or FreshBooks", href: "/ca/integrations" },
      ".",
    ],
  },
];

const FR_STEPS: readonly Step[] = [
  {
    icon: ScanLine,
    title: "Photographiez vos reçus",
    description:
      "Photographiez n'importe quel reçu, téléversez une image ou un PDF, ou transférez un reçu de courriel à votre propre adresse ReceiptOne. Reçus papier et numériques, au même endroit.",
  },
  {
    icon: Layers,
    title: "Vérifiez et classez",
    description: [
      "ReceiptOne lit le commerçant, le montant, la date et les taxes, puis classe chaque dépense à la bonne ",
      { text: "ligne du T2125", href: "/fr/articles/guide-formulaire-t2125" },
      ". La TPS/TVH, la TVQ et la TVP sont suivies par province. Vérifiez tout élément signalé avant de l'enregistrer.",
    ],
  },
  {
    icon: FileDown,
    title: "Exportez des rapports prêts pour l'ARC",
    description: [
      "Obtenez un rapport T2125 ligne par ligne, kilométrage et bureau à domicile compris, en PDF ou en CSV. Envoyez le PDF par courriel à votre comptable, donnez-lui un ",
      { text: "accès en lecture seule", href: "/fr/comptables" },
      " ou envoyez vos reçus vers ",
      { text: "QuickBooks, Xero ou FreshBooks", href: "/fr/integrations" },
      ".",
    ],
  },
];

const US_STEPS: readonly Step[] = [
  {
    icon: ScanLine,
    title: "Snap your receipts",
    description:
      "Photograph any receipt, upload an image or PDF, or forward an e-mail receipt to your own ReceiptOne address. Paper and digital receipts, all in one place.",
  },
  {
    icon: Layers,
    title: "Organized automatically",
    description:
      "ReceiptOne reads the merchant, amount, date and sales tax, then sorts each expense into a Schedule C-friendly category.",
  },
  {
    icon: FileDown,
    title: "Export tax-ready reports",
    description:
      "Export an expense report in one tap. Send it to your accountant or use it to file your own return.",
  },
];

function DescriptionText({ value }: { value: Description }) {
  if (typeof value === "string") return value;
  return value.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <InternalLink
        key={i}
        href={part.href}
        className="font-medium text-ink underline underline-offset-2 transition-[text-underline-offset] duration-150 hover:underline-offset-4"
      >
        {part.text}
      </InternalLink>
    ),
  );
}

/** "CRA-ready" never breaks at its hyphen; the text itself is unchanged. */
function keepTogether(title: string): React.ReactNode {
  const [before, after] = title.split("CRA-ready");
  if (after === undefined) return title;
  return (
    <>
      {before}
      <span className="whitespace-nowrap">CRA-ready</span>
      {after}
    </>
  );
}

export function HowItWorks({ region = "ca" }: { region?: Region }) {
  const fr = useLang() === "fr" && region === "ca";
  const steps = region === "us" ? US_STEPS : fr ? FR_STEPS : CA_STEPS;
  const heading =
    region === "us"
      ? "Three steps from receipt to report"
      : fr
        ? "Du reçu au rapport T2125 en trois étapes"
        : "From receipt to T2125 report in three steps";
  const sub =
    region === "us"
      ? "Snap it, check it, export it. No spreadsheets."
      : fr
        ? "Photographiez, vérifiez, exportez. Sans tableur."
        : "Snap it, check it, export it. No spreadsheets.";

  return (
    <section
      id="how-it-works"
      className={`w-full bg-white px-4 pt-8 pb-8 sm:px-6 sm:pt-10 sm:pb-10 lg:px-8 lg:pt-12 lg:pb-12${region === "us" ? "" : " scroll-mt-22 lg:scroll-mt-26"}`}
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{fr ? "Comment ça marche" : "How it works"}</p>
          <h2 className="mt-2 text-ink">{heading}</h2>
          <p className="mt-3 text-body text-ink-60 sm:text-lead">{sub}</p>
        </div>

        <ol className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-3 lg:mt-12">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="group relative flex flex-col rounded-card border border-hairline bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-hairline hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.18)] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex size-12 items-center justify-center rounded-card bg-ink text-paper">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <span
                    className="font-mono text-5xl font-normal leading-none tracking-mono text-ink-05 sm:text-6xl"
                    aria-hidden
                  >
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lead tracking-body text-ink">
                  {region === "us" ? step.title : keepTogether(step.title)}
                </h3>
                <p className="mt-3 text-body text-ink-60 sm:text-body">
                  <DescriptionText value={step.description} />
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
