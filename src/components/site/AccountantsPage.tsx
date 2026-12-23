import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { IntegrationPage } from "@/components/site/IntegrationPage";
import { PageContainer } from "@/components/site/PageContainer";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import {
  ACCOUNTANTS_COPY,
  ACCOUNTANTS_PATHS,
  SHARE_COPY,
  SHARE_ID,
  accountantsCtaHref,
  shareMailto,
} from "@/lib/accountants-page";
import {
  ACCOUNTANTS_PHOTO,
  ACCOUNTANTS_PHOTO_ALT,
  ACCOUNTANTS_PHOTO_SIZES,
} from "@/lib/accountants-photo";
import type { Lang } from "@/lib/locales";

/** PrimaryCta's quiet peer: same height and radius, outlined. */
const SECONDARY =
  "inline-flex h-11 w-full items-center justify-center gap-2 rounded-card border border-ink px-5 font-display text-body font-semibold text-ink transition-colors hover:bg-ink-05 sm:w-auto";

function CopyLinkButton({ lang }: { lang: Lang }) {
  const t = SHARE_COPY[lang];
  const [copied, setCopied] = useState(false);
  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(t.url);
    } catch {
      // No clipboard access: the link in a prompt, ready to copy by hand.
      window.prompt(t.copy, t.url);
      return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const Icon = copied ? Check : Copy;
  return (
    <>
      <button type="button" onClick={() => void onClick()} className={SECONDARY}>
        <Icon className="size-4" aria-hidden />
        {copied ? t.copied : t.copy}
      </button>
      <span role="status" className="sr-only">
        {copied ? t.copied : ""}
      </span>
    </>
  );
}

/** "Send this to your clients": the link to pass on and an e-mail template. */
function ShareWithClients({ lang }: { lang: Lang }) {
  const t = SHARE_COPY[lang];
  const id = SHARE_ID[lang];
  return (
    <PageContainer
      as="section"
      id={id}
      aria-labelledby={`${id}-h`}
      className="scroll-mt-28 py-6 sm:py-8"
    >
      <div className="rounded-card border border-hairline bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.06)] sm:p-5">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 id={`${id}-h`} className="mt-1 text-h3 text-ink">
          {t.h2}
        </h2>
        <p className="mt-2 text-body text-ink-60">{t.text}</p>
        <p className="mt-3 text-sm text-ink-60">{t.urlLabel}</p>
        <p className="mt-1 text-body font-medium break-all text-ink select-all">{t.url}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <PrimaryCta href={shareMailto(lang)}>{t.email}</PrimaryCta>
          <CopyLinkButton lang={lang} />
        </div>
      </div>
    </PageContainer>
  );
}

/**
 * The hero photo: the full container width, rounded, no shadow (as in articles).
 * In the first screen on most viewports, so eager and high priority; width and
 * height reserve its box.
 */
function HeroPhoto({ lang }: { lang: Lang }) {
  return (
    <img
      {...ACCOUNTANTS_PHOTO}
      sizes={ACCOUNTANTS_PHOTO_SIZES}
      alt={ACCOUNTANTS_PHOTO_ALT[lang]}
      loading="eager"
      decoding="async"
      fetchPriority="high"
      className="mt-6 h-auto w-full rounded-card"
    />
  );
}

/** /ca/accountants and /fr/comptables, on the integration pages' layout. */
export function AccountantsPage({ lang, now }: { lang: Lang; now: string }) {
  const t = SHARE_COPY[lang];
  const shareHref = `${ACCOUNTANTS_PATHS[lang]}#${SHARE_ID[lang]}`;
  return (
    <IntegrationPage
      lang={lang}
      now={now}
      copy={ACCOUNTANTS_COPY[lang]}
      faqId="accountants-faq"
      ctaHref={accountantsCtaHref(lang)}
      heroActions={
        <div
          data-hero-cta
          data-cta-location="hero"
          className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        >
          <PrimaryCta href={shareHref}>{t.heroShare}</PrimaryCta>
          <a href={accountantsCtaHref(lang)} className={SECONDARY}>
            {t.heroTrial}
          </a>
        </div>
      }
      heroMedia={<HeroPhoto lang={lang} />}
      // Accountants have free access: on /ca/accountants the phone bar repeats
      // the hero's first action. /fr/comptables keeps the trial button.
      stickyCta={lang === "en" ? { href: shareHref, label: t.heroShare } : undefined}
    >
      <ShareWithClients lang={lang} />
    </IntegrationPage>
  );
}
