import { Link } from "@tanstack/react-router";
import beaverDriver from "@/assets/figma/beaver-driver.webp";
import { Header } from "@/components/site/Header";
import { HERO_TOP } from "@/components/site/hero-top";
import { HeroCtaRow } from "@/components/site/HeroCtaRow";
import { CA_MILEAGE_FEATURE, FeatureCard, FR_MILEAGE_FEATURE } from "@/components/site/InfoCards";
import { Pricing } from "@/components/site/Pricing";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import type { Lang } from "@/lib/locales";

/**
 * Copy of /ca/drivers and /fr/chauffeurs. Checked against the portal on
 * dev_main (2026-12-29): the GST/HST return worksheet fills input tax credits
 * from receipts and the user enters sales; the Settings switch is labelled
 * "I am a long-haul truck driver" / "Je suis chauffeur de grand routier" and
 * the T2125 report counts eligible trip meals at 80% instead of 50%.
 */
const COPY = {
  en: {
    eyebrow: "For rideshare, delivery and long-haul drivers",
    h1: "Every work kilometre, logged.",
    lead: "ReceiptOne tracks your trips with GPS in the background and splits business from personal, so your T2125 gets the right kilometres. Snap your fuel and maintenance receipts in the same app.",
    imageAlt: "ReceiptOne beaver holding a steering wheel",
    why: { eyebrow: "Why it matters", h2: "Why drivers need this" },
    reasons: [
      {
        title: "Kilometres are money.",
        body: "GPS trip tracking logs the kilometres you drive for work, right next to your receipts, so both end up in the same year-end report.",
      },
      {
        title: "Thermal receipts fade.",
        body: "Gas station receipts can fade in months. Snap them the day you get them, or forward e-mail receipts to your own ReceiptOne address.",
      },
      {
        title: "Rideshare: GST/HST starts with your first fare.",
        body: "The CRA requires Uber and Lyft drivers to register right away. The GST/HST return worksheet adds up the tax on your receipts. You enter your fares and file the return yourself.",
        source: true,
      },
      {
        title: "Long-haul: meals count at 80%.",
        body: "Turn on \u201cI am a long-haul truck driver\u201d in Settings, and meals on eligible trips go into your T2125 report at 80% instead of 50%.",
      },
    ],
    source: { before: "Source: ", label: "Canada Revenue Agency" },
    how: { eyebrow: "Three steps", h2: "How it works" },
    steps: [
      "Snap the receipt or forward the e-mail.",
      "Turn on GPS for work trips.",
      "Export a CRA-ready report for your accountant or your return.",
    ],
    paper: {
      before: "Rather keep a paper log? ",
      label: "Download a free mileage log template",
      to: "/ca/mileage-log-template",
    },
    guides: {
      before: "What can you deduct as a driver? Read our guides: ",
      items: [
        {
          label: "taxes for rideshare and delivery drivers",
          href: "/articles/tax-deductions-rideshare-delivery-drivers-canada",
        },
        {
          label: "mileage and vehicle deductions",
          href: "/articles/mileage-deduction-canada-freelancers",
        },
        {
          label: "tracking GST/HST on expenses",
          href: "/articles/track-gst-hst-business-expenses",
        },
      ],
    },
    disclaimer:
      "ReceiptOne is not affiliated with Uber, Lyft, DoorDash or SkipTheDishes. This page is general information, not tax advice.",
  },
  fr: {
    eyebrow: "Pour les chauffeurs Uber, les livreurs et les grands routiers",
    h1: "Impôts de chauffeur Uber\u00a0: chaque kilomètre compte.",
    lead: "ReceiptOne tient votre journal de kilométrage par GPS, en arrière-plan, et sépare les trajets professionnels des trajets personnels\u00a0: votre T2125 reçoit les bons kilomètres. Photographiez vos reçus d'essence et d'entretien dans la même application.",
    imageAlt: "Le castor de ReceiptOne tenant un volant",
    why: { eyebrow: "Pourquoi c'est important", h2: "Pourquoi les chauffeurs en ont besoin" },
    reasons: [
      {
        title: "Les kilomètres, c'est de l'argent.",
        body: "Le suivi par GPS note les kilomètres parcourus pour le travail, à côté de vos reçus. Les deux se retrouvent dans le même rapport de fin d'année.",
      },
      {
        title: "Les reçus thermiques s'effacent.",
        body: "Un reçu de station-service peut pâlir en quelques mois. Photographiez-le le jour même, ou transférez ceux qui arrivent par courriel à votre propre adresse ReceiptOne.",
      },
      {
        title: "Uber et Lyft\u00a0: la TPS/TVH commence dès la première course.",
        body: "L'ARC exige que les chauffeurs Uber et Lyft s'inscrivent tout de suite. La feuille de travail de déclaration de TPS/TVH additionne la taxe de vos reçus. Vous entrez vos courses et produisez la déclaration vous-même.",
        source: true,
      },
      {
        title: "Grands routiers\u00a0: les repas comptent à 80\u00a0%.",
        body: "Activez «\u00a0Je suis chauffeur de grand routier\u00a0» dans Paramètres, et les repas des voyages admissibles entrent dans votre rapport T2125 à 80\u00a0% au lieu de 50\u00a0%.",
      },
    ],
    source: { before: "Source\u00a0: ", label: "Agence du revenu du Canada" },
    how: { eyebrow: "Trois étapes", h2: "Comment ça fonctionne" },
    steps: [
      "Photographiez le reçu ou transférez le courriel.",
      "Activez le GPS pour vos trajets de travail.",
      "Exportez un rapport prêt pour l'ARC, pour votre comptable ou votre déclaration.",
    ],
    paper: {
      before: "Vous préférez le papier? ",
      label: "Téléchargez un modèle gratuit de registre de kilométrage",
      to: "/fr/modele-registre-kilometrage",
    },
    guides: {
      before: "Que peut déduire un chauffeur? Lisez nos guides\u00a0: ",
      items: [
        {
          label: "déductions pour frais de véhicule et kilométrage",
          href: "/fr/articles/deduction-frais-vehicule-kilometrage",
        },
        {
          label: "TPS/TVH des travailleurs autonomes",
          href: "/fr/articles/tps-tvh-travailleurs-autonomes",
        },
        {
          label: "impôts des chauffeurs et des livreurs (en anglais)",
          href: "/articles/tax-deductions-rideshare-delivery-drivers-canada",
          en: true,
        },
      ],
    },
    disclaimer:
      "ReceiptOne n'est pas affiliée à Uber, Lyft, DoorDash ou SkipTheDishes. Cette page donne des renseignements généraux, pas des conseils fiscaux.",
  },
} as const;

const CRA_SHARING_ECONOMY_URL = {
  en: "https://www.canada.ca/en/revenue-agency/programs/about-canada-revenue-agency-cra/compliance/platform-economy/sharing-economy.html",
  fr: "https://www.canada.ca/fr/agence-revenu/programmes/a-propos-agence-revenu-canada-arc/observation/economie-plateformes/economie-partage.html",
} as const;

const CARD = "rounded-card border border-hairline bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]";
const TEXT_LINK = "underline underline-offset-2 hover:text-ink";
const SECTION = "w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10";

type Reason = { title: string; body: string; source?: boolean };
type Guide = { label: string; href: string; en?: boolean };

function CardNumber({ n }: { n: number }) {
  return (
    <span className="font-mono text-label font-normal tracking-mono text-ink-40" aria-hidden>
      0{n}
    </span>
  );
}

/** Landing page for Canadian drivers: /ca/drivers and /fr/chauffeurs. */
export function DriversPage({ lang, now }: { lang: Lang; now: string }) {
  const t = COPY[lang];
  const reasons: readonly Reason[] = t.reasons;
  const guides: readonly Guide[] = t.guides.items;
  return (
    <main
      data-interactive-page
      className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased"
    >
      <Header />

      {/* Hero */}
      {/* lg:pb-12: from lg the CTA row (QR) and the mascot panel end the hero. */}
      <section
        data-cta-location="hero"
        className={`w-full px-4 ${HERO_TOP} pb-4 sm:px-6 lg:px-8 lg:pb-12`}
      >
        <div className="mx-auto grid w-full max-w-[1200px] gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start xl:grid-cols-[minmax(0,1fr)_420px]">
          <div className="max-w-3xl">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="mt-1 text-ink">{t.h1}</h1>
            <p className="mt-2 max-w-2xl text-lead text-ink-60">{t.lead}</p>
            {/* The landing hero's CTA (HeroCtaRow). The column is at least 630px
                wide from lg, so the full row fits (FR in its narrower size). */}
            <HeroCtaRow
              from="lg"
              lang={lang}
              region="ca"
              qrSize={lang === "fr" ? 96 : 112}
              gap={lang === "fr" ? 52 : 56}
              className="mt-4"
              badgeAlign="sm:justify-start"
            />
          </div>
          {/* The mascot stands on the panel's bottom edge. */}
          <div className="flex items-end justify-center overflow-hidden rounded-card bg-peach px-4 pt-6">
            <img
              src={beaverDriver}
              alt={t.imageAlt}
              width={560}
              height={829}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="block h-auto w-[200px] lg:w-[240px] xl:w-[280px]"
            />
          </div>
        </div>
      </section>

      {/* Why drivers need this */}
      <section className={SECTION}>
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-4">
            <p className="eyebrow">{t.why.eyebrow}</p>
            <h2 className="mt-1 text-ink">{t.why.h2}</h2>
          </div>
          <ol className="grid gap-3 md:grid-cols-2">
            {reasons.map((reason, i) => (
              <li key={reason.title} className={`${CARD} flex flex-col p-4 sm:p-5`}>
                <CardNumber n={i + 1} />
                <h3 className="mt-2 text-lead tracking-body text-ink">{reason.title}</h3>
                <p className="mt-1.5 text-body text-ink-60">{reason.body}</p>
                {reason.source && (
                  <p className="mt-1.5 text-sm text-ink-60">
                    {t.source.before}
                    <a
                      href={CRA_SHARING_ECONOMY_URL[lang]}
                      target="_blank"
                      rel="noopener"
                      data-no-anim
                      className={TEXT_LINK}
                    >
                      {t.source.label}
                    </a>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Mileage: the same card the landing shows in InfoCards */}
      <section className={SECTION}>
        <div className="mx-auto w-full max-w-[1200px]">
          <FeatureCard feature={lang === "fr" ? FR_MILEAGE_FEATURE : CA_MILEAGE_FEATURE} />
        </div>
      </section>

      {/* How it works */}
      <section className={SECTION}>
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-4">
            <p className="eyebrow">{t.how.eyebrow}</p>
            <h2 className="mt-1 text-ink">{t.how.h2}</h2>
          </div>
          <ol className="grid gap-3 md:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step} className={`${CARD} flex flex-col p-4 sm:p-5`}>
                <CardNumber n={i + 1} />
                <p className="mt-2 text-body text-ink-80">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-body text-ink-60">
            {t.paper.before}
            <Link
              to={t.paper.to}
              data-no-anim
              className="text-ink underline underline-offset-2 hover:text-ink-80"
            >
              {t.paper.label}
            </Link>
            .
          </p>
        </div>
      </section>

      <Pricing region="ca" />
      <FinalCta />

      <div className="w-full px-4 pb-6 sm:px-6 lg:px-8">
        <p className="mx-auto w-full max-w-[1200px] text-sm text-ink-60">
          {t.guides.before}
          {guides.map((g, i) => (
            <span key={g.href}>
              {i > 0 && ", "}
              <Link
                to={g.href as string}
                hrefLang={g.en ? "en" : undefined}
                data-no-anim
                className={TEXT_LINK}
              >
                {g.label}
              </Link>
            </span>
          ))}
          .
        </p>
        <p className="mx-auto mt-2 w-full max-w-[1200px] text-sm text-ink-60">{t.disclaimer}</p>
      </div>

      <Footer region="ca" now={now} />
    </main>
  );
}
