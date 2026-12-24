import eagle560 from "@/assets/figma/us-eagle-soon-560.webp";
import eagle1000 from "@/assets/figma/us-eagle-soon-1000.webp";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import { US_COMING_SOON, US_COMING_SOON_LINK } from "@/lib/us-site";

/** /us while US_SITE_ENABLED (src/lib/us-site.ts) is false. */
export function UsComingSoonPage() {
  return (
    <main
      data-interactive-page
      className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased"
    >
      <Header />
      <section
        data-cta-location="hero"
        className="w-full px-4 pt-24 pb-10 sm:px-6 lg:px-8 lg:pt-28 lg:pb-14"
      >
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h1 className="text-ink">{US_COMING_SOON}</h1>
            <p className="mt-4 max-w-[500px] text-lead text-ink-60">
              We're working on a version built for US taxes. ReceiptOne is available in Canada
              today.
            </p>
            <div className="mt-6 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row sm:gap-6">
              <PrimaryCta href={US_COMING_SOON_LINK.href}>{US_COMING_SOON_LINK.label}</PrimaryCta>
              <a
                href="/us/articles"
                data-no-anim
                className="font-medium text-ink underline underline-offset-2 hover:text-ink-80"
              >
                Read our US tax guides
              </a>
            </div>
          </div>
          <div className="pointer-events-none relative flex items-center justify-center">
            {/* The full US hero's radial glow (TopBanner). */}
            <div
              className="absolute inset-0 scale-110 rounded-pill bg-ember/[0.08] blur-[80px]"
              aria-hidden
            />
            {/* First frame of the full US hero's video (hero-eagle-hq.mp4), on
                pure white: multiply drops the white and keeps the soft shadow. */}
            <img
              src={eagle560}
              srcSet={`${eagle560} 560w, ${eagle1000} 1000w`}
              sizes="(min-width: 1024px) 520px, (min-width: 640px) 340px, 280px"
              alt="Eagle mascot wearing a USA cap, reading a receipt"
              width={1000}
              height={1000}
              fetchPriority="high"
              className="relative h-auto w-full max-w-[280px] mix-blend-multiply sm:max-w-[340px] lg:max-w-[520px]"
            />
          </div>
        </div>
      </section>
      <Footer region="us" />
    </main>
  );
}

/** The holding line with its link, in place of a US guide's call to action. */
function UsComingSoonNote({ className = "" }: { className?: string }) {
  return (
    <p data-us-coming-soon className={`font-sans text-body text-ink-80 ${className}`.trim()}>
      {US_COMING_SOON}{" "}
      <a
        href={US_COMING_SOON_LINK.href}
        data-no-anim
        className="font-medium text-ink underline underline-offset-2 hover:text-ink-80"
      >
        {US_COMING_SOON_LINK.label}
      </a>
    </p>
  );
}

const CARD = "rounded-card border border-hairline bg-white p-4 text-center sm:p-5";

/** In a US guide's body, where the "How ReceiptOne helps" box goes. */
export function UsComingSoonCard() {
  return (
    <aside className="mb-5 mt-10">
      <UsComingSoonNote className={CARD} />
    </aside>
  );
}

/** The same card as a page section, for a page without that box. */
export function UsComingSoonBlock() {
  return (
    <aside className="px-4 pb-6 sm:px-6 sm:pb-8 lg:px-8 lg:pb-10">
      <UsComingSoonNote className={`mx-auto max-w-[760px] ${CARD}`} />
    </aside>
  );
}
