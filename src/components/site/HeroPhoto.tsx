/** A page's hero photo; the same object is its schema's primary image. */
export interface HeroPhotoSource {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

/** Rendered width: the PageContainer box, 1200px at most. */
const SIZES =
  "(min-width: 1264px) 1200px, (min-width: 1024px) calc(100vw - 64px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)";

/**
 * The hero photo of the accountants and integration pages (IntegrationPage's
 * `heroMedia`): the full container width, rounded, no shadow (as in articles).
 * In the first screen on most viewports, so eager and high priority; width and
 * height reserve its box.
 */
export function HeroPhoto({ photo, alt }: { photo: HeroPhotoSource; alt: string }) {
  return (
    <img
      {...photo}
      sizes={SIZES}
      alt={alt}
      loading="eager"
      decoding="async"
      fetchPriority="high"
      className="mt-6 h-auto w-full rounded-card"
    />
  );
}
