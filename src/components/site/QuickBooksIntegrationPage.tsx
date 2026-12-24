import { HeroPhoto } from "@/components/site/HeroPhoto";
import { IntegrationPage } from "@/components/site/IntegrationPage";
import { QBO_PHOTO } from "@/lib/integration-photos";
import type { Lang } from "@/lib/locales";
import { QBO_COPY, qboCtaHref } from "@/lib/quickbooks-page";

/** /ca/integrations/quickbooks and /fr/integrations/quickbooks. */
export function QuickBooksIntegrationPage({ lang, now }: { lang: Lang; now: string }) {
  return (
    <IntegrationPage
      lang={lang}
      now={now}
      copy={QBO_COPY[lang]}
      faqId="qbo-faq"
      ctaHref={qboCtaHref(lang)}
      brand="quickbooks"
      heroMedia={<HeroPhoto photo={QBO_PHOTO.photo} alt={QBO_PHOTO.alt[lang]} />}
    />
  );
}
