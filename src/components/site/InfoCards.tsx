import receipts640 from "@/assets/figma/feature-receipts-640.webp";
import receiptsFull from "@/assets/figma/feature-receipts.webp";
import reports640 from "@/assets/figma/feature-reports-640.webp";
import reportsFull from "@/assets/figma/feature-reports.webp";
import homeOffice640 from "@/assets/figma/feature-home-office-640.webp";
import homeOfficeFull from "@/assets/figma/feature-home-office.webp";
import webApp640 from "@/assets/figma/feature-webapp-640.webp";
import webAppFull from "@/assets/figma/feature-webapp.webp";
import mileage640 from "@/assets/figma/feature-mileage-640.webp";
import mileageFull from "@/assets/figma/feature-mileage.webp";
import usReceipts from "@/assets/figma/feat-receipts-us.webp";
import usReports from "@/assets/figma/feat-reports-us.webp";
import usExport from "@/assets/figma/mileage-auto/US/Animation.png";
import usMileage from "@/assets/figma/mileage-auto/US/Animation1.png";
import usHomeOffice from "@/assets/figma/mileage-auto/US/Animation2.png";
import { useLang } from "@/lib/use-lang";

type Feature = {
  label: string;
  title: string;
  desc: string;
  img: string;
  /** Responsive candidates for img. Unset on /us, which has one file per card. */
  srcSet?: string;
  alt: string;
  /**
   * A 4:3 illustration (640x480 and 960x720 files) shown 450px wide from sm
   * instead of a 300px square phone image. Set on every CA/FR card.
   */
  illustration?: boolean;
};

/** 640w + 960w srcset for a 4:3 feature illustration. */
const srcset = (w640: string, w960: string) => `${w640} 640w, ${w960} 960w`;

const RECEIPTS_SRCSET = srcset(receipts640, receiptsFull);
const REPORTS_SRCSET = srcset(reports640, reportsFull);
const WEBAPP_SRCSET = srcset(webApp640, webAppFull);
const MILEAGE_SRCSET = srcset(mileage640, mileageFull);
const HOME_OFFICE_SRCSET = srcset(homeOffice640, homeOfficeFull);

const CA_FEATURES: Feature[] = [
  {
    label: "Receipts",
    title: "Every receipt in one place",
    desc: "Snap a photo, upload an image or PDF, or forward an e-mail receipt. ReceiptOne reads the details and you check them.",
    img: receipts640,
    srcSet: RECEIPTS_SRCSET,
    illustration: true,
    alt: "ReceiptOne expense list with Esso, Adobe and Air Canada receipts and merchant, total and GST/HST read automatically",
  },
  {
    label: "Reports",
    title: "Reports whenever you need them",
    desc: "Export to PDF or CSV with totals, categories and links to each receipt.",
    img: reports640,
    srcSet: REPORTS_SRCSET,
    illustration: true,
    alt: "ReceiptOne reports screen with total expenses and a T2125 report ready to export as PDF or CSV",
  },
  {
    label: "Web app",
    title: "Scan on your phone. Manage on your computer.",
    desc: "Receipts you capture on your phone show up in the web app right away.",
    img: webApp640,
    srcSet: WEBAPP_SRCSET,
    illustration: true,
    alt: "ReceiptOne web app dashboard on a laptop next to the mobile app, with a receipt synced from the phone",
  },
  {
    label: "Mileage",
    title: "Mileage logged by GPS",
    desc: "Turn on trip tracking once and your work trips are recorded in the background. Tag each trip business or personal, and your T2125 report fills in the kilometres for Chart A.",
    img: mileage640,
    srcSet: MILEAGE_SRCSET,
    illustration: true,
    alt: "ReceiptOne mileage map with a GPS route, 4,091.2 business kilometres and 34.1% business use",
  },
  {
    label: "Home office",
    title: "Track your home office expenses",
    desc: "Enter your home expenses and the size of your workspace and your home. ReceiptOne works out the workspace percentage and applies it to your home costs, ready for your T2125.",
    img: homeOffice640,
    srcSet: HOME_OFFICE_SRCSET,
    illustration: true,
    alt: "ReceiptOne home office calculation with a CAD 4,320 deduction on T2125 line 9945 and a 14.12% business-use share",
  },
];

/**
 * French copy of CA_FEATURES (same images). Tax wording follows the portal's
 * fr locale: "Tableau A", "pourcentage d'utilisation professionnelle".
 */
const FR_FEATURES: Feature[] = [
  {
    label: "Reçus",
    title: "Tous vos reçus au même endroit",
    desc: "Prenez une photo, téléversez une image ou un PDF, ou transférez un reçu de courriel. ReceiptOne en lit les détails et vous les vérifiez.",
    img: receipts640,
    srcSet: RECEIPTS_SRCSET,
    illustration: true,
    alt: "Liste des dépenses de ReceiptOne avec des reçus d'Esso, d'Adobe et d'Air Canada, dont le commerçant, le total et la TPS/TVH sont lus automatiquement",
  },
  {
    label: "Rapports",
    title: "Des rapports quand vous en avez besoin",
    desc: "Exportez en PDF ou en CSV avec les totaux, les catégories et des liens vers chaque reçu.",
    img: reports640,
    srcSet: REPORTS_SRCSET,
    illustration: true,
    alt: "Écran des rapports de ReceiptOne avec le total des dépenses et un rapport T2125 prêt à exporter en PDF ou en CSV",
  },
  {
    label: "Application Web",
    title: "Numérisez sur votre téléphone. Gérez sur votre ordinateur.",
    desc: "Les reçus saisis sur votre téléphone apparaissent aussitôt dans l'application Web.",
    img: webApp640,
    srcSet: WEBAPP_SRCSET,
    illustration: true,
    alt: "Tableau de bord de l'application Web ReceiptOne sur un ordinateur portable à côté de l'application mobile, avec un reçu synchronisé depuis le téléphone",
  },
  {
    label: "Kilométrage",
    title: "Kilométrage enregistré par GPS",
    desc: "Activez le suivi des trajets une seule fois et vos trajets professionnels sont enregistrés en arrière-plan. Indiquez si chaque trajet est professionnel ou personnel, et votre rapport T2125 remplit les kilomètres du Tableau A.",
    img: mileage640,
    srcSet: MILEAGE_SRCSET,
    illustration: true,
    alt: "Carte du kilométrage de ReceiptOne avec un trajet GPS, 4 091,2 kilomètres professionnels et une utilisation professionnelle de 34,1\u00a0%",
  },
  {
    label: "Bureau à domicile",
    title: "Suivez les dépenses de votre bureau à domicile",
    desc: "Entrez vos dépenses du domicile ainsi que la superficie de votre espace de travail et de votre domicile. ReceiptOne calcule le pourcentage de l'espace de travail et l'applique à vos frais de résidence, prêt pour votre T2125.",
    img: homeOffice640,
    srcSet: HOME_OFFICE_SRCSET,
    illustration: true,
    alt: "Calcul du bureau à domicile dans ReceiptOne avec une déduction de 4 320\u00a0$ CA à la ligne 9945 du T2125 et un pourcentage d'utilisation professionnelle de 14,12\u00a0%",
  },
];

/**
 * /us keeps its own images (the -us files are the CA art from before the
 * 2026-12 refresh) and its own alt text, and renders without a srcset.
 */
const US_FEATURES: Feature[] = CA_FEATURES.map(
  ({ srcSet: _caSrcSet, illustration: _caIllustration, ...f }) => {
    if (f.label === "Receipts")
      return {
        ...f,
        img: usReceipts,
        alt: "ReceiptOne app showing receipts list with USD amounts",
      };
    if (f.label === "Reports")
      return { ...f, img: usReports, alt: "ReceiptOne app showing reports list" };
    if (f.label === "Web app")
      return { ...f, img: usExport, alt: "ReceiptOne app showing CSV export screen" };
    if (f.label === "Mileage")
      return {
        ...f,
        img: usMileage,
        alt: "ReceiptOne app showing mileage map tracking",
        desc: "Turn on trip tracking once and your work trips are recorded in the background. Tag each trip business or personal, and ReceiptOne separates business from personal miles, so your mileage log stays organized.",
      };
    if (f.label === "Home office")
      return {
        ...f,
        img: usHomeOffice,
        alt: "ReceiptOne app showing home office deduction results",
        desc: "Enter your home expenses and your office and home square footage. ReceiptOne works out your office percentage of home costs (the regular method) and, on the web app, the simplified method at $5 per sq ft up to 300 sq ft, so you can compare them.",
      };
    return f;
  },
);

export function InfoCards({ region = "ca" }: { region?: "ca" | "us" }) {
  const fr = useLang() === "fr" && region === "ca";
  const FEATURES = region === "us" ? US_FEATURES : fr ? FR_FEATURES : CA_FEATURES;
  const heading =
    region === "us"
      ? {
          eyebrow: "Features",
          title: "One app for receipts, mileage and reports.",
        }
      : fr
        ? {
            eyebrow: "Fonctionnalités",
            title: "Une seule application pour les reçus, le kilométrage et les rapports.",
          }
        : {
            eyebrow: "Features",
            title: "One app for receipts, mileage and reports.",
          };
  return (
    <section
      id="benefits"
      className={`w-full px-4 pt-16 pb-4 sm:px-6 sm:pt-20 sm:pb-6 lg:px-8${region === "us" ? "" : " scroll-mt-22 lg:scroll-mt-26"}`}
    >
      <div className="mx-auto w-full max-w-[1200px]">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="eyebrow">{heading.eyebrow}</p>
          <h2 className="mt-2 text-ink">{heading.title}</h2>
        </div>

        {/* Feature cards */}
        <div className="flex flex-col gap-6">
          {FEATURES.map((f, i) => (
            <FeatureCard
              key={f.title}
              feature={f}
              imageFirst={i % 2 !== 0}
              compact={region !== "us"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** The Canadian "Mileage" card, also shown on /ca/drivers. */
export const CA_MILEAGE_FEATURE: Feature = CA_FEATURES.find((f) => f.label === "Mileage")!;

/** Its French copy, on /fr/chauffeurs. */
export const FR_MILEAGE_FEATURE: Feature = FR_FEATURES.find((f) => f.label === "Kilométrage")!;

/** One feature card: eyebrow, h3 and copy beside a phone mockup. */
export function FeatureCard({
  feature: f,
  imageFirst = false,
  compact = false,
}: {
  feature: Feature;
  /** Puts the image on the left at lg and up (odd rows on the landing page). */
  imageFirst?: boolean;
  /** Tighter padding and gap on phones (the /ca and /fr landing pages). */
  compact?: boolean;
}) {
  return (
    <div className={`rounded-card bg-white ${compact ? "p-5 sm:p-8" : "p-8"} shadow-sm lg:p-12`}>
      <div
        className={`grid grid-cols-1 items-center ${compact ? "gap-6 sm:gap-12" : "gap-12"} lg:grid-cols-2`}
      >
        {/* Text */}
        <div className="text-center lg:text-left">
          <p className="eyebrow text-ember-text">{f.label}</p>
          <h3 className="mt-3 text-ink">{f.title}</h3>
          <p className="mt-4 text-body text-ink-80">{f.desc}</p>
        </div>

        {/* Image — order-first on odd rows puts it left */}
        <div className={`flex justify-center ${imageFirst ? "lg:order-first" : ""}`}>
          {f.illustration ? (
            // 4:3 illustration (every CA/FR card) in the same lifted frame as
            // the /us phone images. 450px wide from sm, so 337.5px tall, a
            // little taller than a 300px phone image; below sm it fills the card,
            // which is the viewport less 16px section and 32px (compact: 20px)
            // card padding on each side.
            <MockupFrame
              src={f.img}
              srcSet={f.srcSet}
              sizes={
                f.srcSet
                  ? `(min-width: 640px) 450px, calc(100vw - ${compact ? 72 : 96}px)`
                  : undefined
              }
              alt={f.alt}
              width={640}
              height={480}
              wrapperClass="relative w-full sm:w-auto"
              widthClass="w-full"
              smWidthClass="sm:w-[450px]"
            />
          ) : (
            <MockupFrame
              src={f.img}
              srcSet={f.srcSet}
              // Matches the rendered width below: 260px, 300px from sm.
              sizes={f.srcSet ? "(min-width: 640px) 300px, 260px" : undefined}
              alt={f.alt}
              // Every feature image is square (CA webp at 600px = 2x the 300px
              // max display; US PNGs at 1344px), so these reserve the box.
              width={600}
              height={600}
              widthClass="w-[260px]"
              smWidthClass="sm:w-[300px]"
            />
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * The lifted image frame every feature card uses: a soft ember glow behind
 * the image, 2rem corners and a large drop shadow. Only the width differs
 * between the square phone images and the 3:2 illustrations.
 */
function MockupFrame({
  wrapperClass = "relative",
  widthClass,
  smWidthClass,
  ...img
}: {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  wrapperClass?: string;
  /** Width below sm, e.g. "w-[260px]". */
  widthClass: string;
  /** Width from sm, e.g. "sm:w-[300px]". */
  smWidthClass: string;
}) {
  return (
    <div className={wrapperClass}>
      {/* rounded-[2.5rem] traces the image's corners below, not a card.
          Deliberately outside the two-radius vocabulary -- do not
          collapse to rounded-card. */}
      <div className="absolute inset-0 rounded-[2.5rem] bg-ember/10 blur-2xl" />
      {/* rounded-[2rem] is the phone's own corner radius, not a card
          radius. Deliberately outside the two-radius vocabulary --
          collapsing it to 12px makes the mockup read as a bug. */}
      <img
        {...img}
        className={`relative h-auto ${widthClass} rounded-[2rem] shadow-[0_24px_64px_rgba(0,0,0,0.5)] ${smWidthClass}`}
        loading="lazy"
        draggable={false}
      />
    </div>
  );
}
