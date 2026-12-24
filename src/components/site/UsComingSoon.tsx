import eaglePoster from "@/assets/figma/hero-eagle-poster.png";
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
          {/* The file has wide empty margins either side of the eagle: cropped by the box. */}
          <img
            src={eaglePoster}
            alt="Eagle mascot wearing a USA cap, reading a receipt"
            width={1200}
            height={672}
            fetchPriority="high"
            className="mx-auto aspect-[4/5] w-full max-w-[280px] object-cover sm:max-w-[340px] lg:max-w-[460px]"
          />
        </div>
      </section>
      <Footer region="us" />
    </main>
  );
}

/** The holding line with its link, in place of a US guide's call to action. */
export function UsComingSoonNote({ className = "" }: { className?: string }) {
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

/** The note as a small card of its own, for a page with no other call-to-action block. */
export function UsComingSoonBlock() {
  return (
    <aside className="px-4 pb-6 sm:px-6 sm:pb-8 lg:px-8 lg:pb-10">
      <UsComingSoonNote className="mx-auto max-w-[760px] rounded-card border border-hairline bg-white p-4 text-center sm:p-5" />
    </aside>
  );
}
