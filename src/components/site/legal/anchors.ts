/**
 * Landing on an anchor of /terms and /privacy (and /fr/terms, /fr/privacy):
 * e.g. /privacy#section-2-6. Kept apart from the components so both documents
 * share one offset and one correction.
 */

/**
 * Clearance for an anchor under the sticky top bar: the bar has two rows
 * (111px) below `sm` and one (73px) from there up.
 */
export const ANCHOR_OFFSET = "scroll-mt-32 sm:scroll-mt-24";

/** How long after opening a deep link the page may still correct its position. */
const SETTLE_WINDOW_MS = 3000;

/**
 * The web fonts arrive after the first paint and re-wrap the whole document,
 * which moves a section far down the page by hundreds of pixels after the
 * jump to it has already been made. Once the fonts are in, land on the section
 * again, without animation. Returns the cancel function.
 */
export function settleOnAnchor(id: string): () => void {
  let cancelled = false;
  const opened = performance.now();
  void document.fonts?.ready.then(() => {
    // Late fonts must not pull back a reader who has moved on.
    if (cancelled || performance.now() - opened > SETTLE_WINDOW_MS) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
  });
  return () => {
    cancelled = true;
  };
}
