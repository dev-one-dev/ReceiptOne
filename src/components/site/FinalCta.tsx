import { ROUTES } from "@/lib/routes";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import { useLang } from "@/lib/use-lang";

const COPY = {
  en: {
    h2: "Ready for cleaner receipts and easier tax time?",
    body: "Start your 7-day free trial and keep receipts, mileage, and expense reports organized in one place.",
    trial: "Start 7-day free trial",
    login: "Log in",
    note: "Cancel anytime · Export anytime · 7-day free trial",
  },
  fr: {
    h2: "Des reçus en ordre et des impôts plus simples?",
    body: "Commencez votre essai gratuit de 7 jours et gardez vos reçus, votre kilométrage et vos rapports au même endroit.",
    trial: "Commencer l'essai gratuit de 7 jours",
    login: "Se connecter",
    note: "Annulez en tout temps · Exportez en tout temps · Essai gratuit de 7 jours",
  },
} as const;

export function FinalCta() {
  const lang = useLang() === "fr" ? "fr" : "en";
  const t = COPY[lang];
  return (
    <section
      id="final-cta"
      data-cta-location="final_cta"
      className="w-full px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div
        data-surface="void"
        className="relative mx-auto w-full max-w-[1200px] overflow-hidden rounded-card bg-ink px-6 py-14 text-center sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(60% 80% at 50% 0%, rgba(255,255,255,0.18), transparent 70%), radial-gradient(40% 60% at 100% 100%, rgba(255,255,255,0.08), transparent 60%)",
          }}
        />
        <div className="relative">
          {/* TODO(eyebrow): this section has no label above its heading. Every
              other section carries one. Add <p className="eyebrow">
              with real copy -- deliberately not invented here. */}
          <h2 className="mx-auto max-w-3xl text-paper">{t.h2}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-body text-paper-80 sm:text-lead">{t.body}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryCta
              href={ROUTES.signup}
              surface="void"
              className={lang === "fr" ? "max-[413px]:px-3 max-[413px]:text-sm" : undefined}
            >
              {t.trial}
            </PrimaryCta>
            <a
              href={ROUTES.login}
              className="inline-flex w-full items-center justify-center rounded-pill border border-hairline-void px-7 py-3.5 text-lead tracking-body text-paper transition-colors hover:bg-paper-10 sm:w-auto"
            >
              {t.login}
            </a>
          </div>
          <p className="mt-5 text-sm text-paper-60">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
