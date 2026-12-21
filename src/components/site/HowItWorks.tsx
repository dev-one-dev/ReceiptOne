import { ScanLine, Layers, FileDown } from "lucide-react";
import { useLang } from "@/lib/use-lang";

type Region = "ca" | "us";

const CA_STEPS = [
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
      "ReceiptOne reads the merchant, amount, date and tax, then sorts each expense into a category. GST, HST and PST are tracked by province.",
  },
  {
    icon: FileDown,
    title: "Export CRA-ready reports",
    description:
      "Export an expense report in one tap. Send it to your accountant or use it to file your own return.",
  },
];

const FR_STEPS = [
  {
    icon: ScanLine,
    title: "Photographiez vos reçus",
    description:
      "Photographiez n'importe quel reçu, téléversez une image ou un PDF, ou transférez un reçu de courriel à votre propre adresse ReceiptOne. Reçus papier et numériques, au même endroit.",
  },
  {
    icon: Layers,
    title: "Organisés automatiquement",
    description:
      "ReceiptOne lit le commerçant, le montant, la date et les taxes, puis classe chaque dépense par catégorie. La TPS, la TVH et la TVP sont suivies par province.",
  },
  {
    icon: FileDown,
    title: "Exportez des rapports prêts pour l'ARC",
    description:
      "Exportez un rapport de dépenses en un geste. Envoyez-le à votre comptable ou servez-vous-en pour produire vous-même votre déclaration.",
  },
];

const US_STEPS = [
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

export function HowItWorks({ region = "ca" }: { region?: Region }) {
  const fr = useLang() === "fr" && region === "ca";
  const steps = region === "us" ? US_STEPS : fr ? FR_STEPS : CA_STEPS;
  const heading =
    region === "us"
      ? "Three steps from receipt to report"
      : fr
        ? "Trois étapes, du reçu au rapport"
        : "Three steps from receipt to report";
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
                <h3 className="mt-6 text-lead tracking-body text-ink">{step.title}</h3>
                <p className="mt-3 text-body text-ink-60 sm:text-body">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
