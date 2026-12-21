import { IntegrationPage } from "@/components/site/IntegrationPage";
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
    />
  );
}
