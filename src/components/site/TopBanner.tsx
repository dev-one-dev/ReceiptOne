import beaverHeroVideo from "@/assets/figma/hero-beaver-hq.mp4";
import beaverHeroPoster from "@/assets/figma/hero-beaver-poster.webp";
import eagleHeroVideo from "@/assets/figma/hero-eagle-hq.mp4";
import eagleHeroPoster from "@/assets/figma/hero-eagle-poster.png";
import { HeroCtaRow } from "@/components/site/HeroCtaRow";
import { useLang } from "@/lib/use-lang";
import { AnnouncementPill } from "@/components/site/AnnouncementPill";
import type { Announcement } from "@/lib/roadmap";
import { useEffect, useState } from "react";

// Intrinsic sizes of the poster PNGs, so the poster reserves its box before
// it loads. The videos share each poster's aspect ratio.
const POSTER_SIZE = {
  ca: { width: 1200, height: 626 },
  us: { width: 1200, height: 672 },
} as const;

const MASCOT_FILTER = { filter: "brightness(1.15) contrast(1.08)" };

/** The visitor asked for less motion or less data. Browser only. */
function prefersStill(): boolean {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData === true
  );
}

/** True once the window `load` event has fired (immediately if it already has). */
function useWindowLoaded(): boolean {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (document.readyState === "complete") {
      setLoaded(true);
      return;
    }
    const onLoad = () => setLoaded(true);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);
  return loaded;
}

export function TopBanner({
  region = "ca",
  announcement = null,
}: {
  region?: "ca" | "us";
  /** Latest shipped feature, from the route loader; null renders nothing. */
  announcement?: Announcement | null;
}) {
  const heroVideo = region === "us" ? eagleHeroVideo : beaverHeroVideo;
  const heroPoster = region === "us" ? eagleHeroPoster : beaverHeroPoster;
  const fr = useLang() === "fr" && region === "ca";
  const poster = POSTER_SIZE[region];
  const mascotLabel =
    region === "us"
      ? "Eagle mascot wearing a USA cap, reading a receipt"
      : fr
        ? "Mascotte castor portant une casquette canadienne et lisant un reçu"
        : "Beaver mascot wearing a Canadian cap, reading a receipt";
  const loaded = useWindowLoaded();
  // /ca and /fr keep the poster, and never request the video, for visitors who
  // prefer less motion or data. `loaded` is false on the server and in the
  // first client render, so this is only read after hydration.
  const videoReady = loaded && (region === "us" || !prefersStill());
  const [videoPlaying, setVideoPlaying] = useState(false);
  return (
    <section
      data-cta-location="hero"
      className="relative w-full overflow-visible px-4 pt-20 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          {/* ── LEFT COLUMN ── */}
          {/* pb-12 from lg (/us: xl): the CTA row is this column's last element and,
              where the column sets the hero's height (/ca, /fr), it sat on
              the hero's bottom edge. 48px under it; where the mascot is
              taller (/us) the hero does not grow. */}
          {/* max-sm:min-w-0 (/ca, /fr): on phones nothing can push it past the margins. */}
          <div
            className={`flex flex-col items-center text-center lg:items-start lg:text-left ${region === "us" ? "xl:pb-12" : "max-sm:min-w-0 lg:pb-12"}`}
          >
            {/* TODO(eyebrow): the hero has no label above the h1. Add
                <p className="eyebrow"> with real copy -- deliberately not
                invented here. */}
            {/* Announcement pill: present or absent at SSR, never reserved space */}
            {announcement && <AnnouncementPill announcement={announcement} narrow={fr} />}
            {/* H1 */}
            {/* FR below 390px: "automatiquement." is 338px wide at 44px, more than
                the 288-328px between the margins; the 36px step fits. */}
            <h1 className={fr ? "text-ink max-[389px]:text-h2" : "text-ink"}>
              {region === "us" ? (
                <>
                  Turn receipts into IRS-ready reports, automatically
                  <span className="text-ember">.</span>
                </>
              ) : fr ? (
                <>
                  Transformez vos reçus en rapports prêts pour l'ARC, automatiquement
                  <span className="text-ember">.</span>
                </>
              ) : (
                <>
                  Turn receipts into CRA-ready reports, automatically
                  <span className="text-ember">.</span>
                </>
              )}
            </h1>

            {/* Subheadline: both paragraphs same size and color */}
            <div className="mt-5 max-w-[500px] font-sans">
              <p className="text-lead text-ink-60 sm:text-lead">
                {fr
                  ? "Photographiez vos reçus, notez votre kilométrage et exportez des rapports que votre comptable peut utiliser."
                  : "Snap receipts, log mileage and export reports your accountant can use."}
              </p>
              <p className="mt-2 text-lead text-ink-60 sm:text-lead">
                {region === "us"
                  ? "Built for US freelancers, contractors and small businesses."
                  : fr
                    ? "Conçu pour les travailleurs autonomes, les contractuels et les petites entreprises du Canada."
                    : "Built for Canadian freelancers, contractors and small businesses."}
              </p>
            </div>

            {/* Web CTA + store badges: see HeroCtaRow. Below xl the row it
                always was (button, then badges; stacked on phones, wrapping
                from sm). From xl: [button + no-card line], a 56px gap, [or get
                the app: QR + badges]. Only from xl: at 1024 the left column is
                456px, too narrow. At 1280+ it is 576px and the hero's content
                runs on into a 48px gap before the mascot column (624px in
                all). FR uses a 96px tile and a 52px gap: its row is 622.5. */}
            {/* relative z-10: the mascot video below is 190% wide and later in
                DOM order, so without a stacking context it sat on top of the
                Google Play badge at desktop widths and swallowed its clicks. */}
            <HeroCtaRow
              from="xl"
              lang={fr ? "fr" : "en"}
              region={region}
              qrSize={fr ? 96 : 112}
              gap={fr ? 52 : 56}
              className="relative z-10 mt-6"
              badgeAlign="lg:justify-start"
              noCardAlways={region !== "us"}
            />
          </div>

          {/* ── RIGHT COLUMN — Mascot ── */}
          {/* pointer-events-none: purely decorative, and its oversized video
              overlaps the left column's CTA row on desktop. */}
          <div className="pointer-events-none relative flex items-center justify-center overflow-visible">
            {/* Radial glow */}
            <div
              className="pointer-events-none absolute inset-0 scale-110 rounded-pill bg-ember/[0.08] blur-[80px]"
              aria-hidden
            />
            {/* Ground shadow */}
            <div
              className="pointer-events-none absolute bottom-[3%] left-1/2 h-10 w-4/5 -translate-x-1/2 rounded-pill bg-ink-10 blur-3xl"
              aria-hidden
            />
            {/* Mascot — dominates right side. The poster <img> is the first
                paint and the LCP element, and it keeps the box in flow. The
                video mounts only after window load, laid exactly over it,
                and the two swap opacity on the first played frame. Both use
                multiply, so they are never visible at the same time. */}
            <img
              src={heroPoster}
              width={poster.width}
              height={poster.height}
              fetchPriority="high"
              decoding="async"
              alt={mascotLabel}
              style={MASCOT_FILTER}
              className={`pointer-events-none relative h-auto w-[190%] max-w-none object-contain mix-blend-multiply ${
                videoPlaying ? "opacity-0" : ""
              }`}
            />
            {videoReady && (
              <video
                style={MASCOT_FILTER}
                className={`pointer-events-none absolute left-1/2 top-1/2 h-auto w-[190%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain mix-blend-multiply ${
                  videoPlaying ? "" : "opacity-0"
                }`}
                autoPlay
                loop
                muted
                playsInline
                aria-hidden
                onPlaying={() => setVideoPlaying(true)}
              >
                <source src={heroVideo} type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
