/**
 * Writes the responsive widths of every article hero next to it:
 * public/articles/{slug}.webp (1280x720) -> {slug}-480.webp, -672.webp and
 * -960.webp, same 16:9 crop, scaled down only. Article pages list them in the
 * hero's srcset (articleHeroSrcSet in src/lib/articles.ts); the 1280 file stays
 * the src, the 2x/3x choice and the og:image source.
 *
 * The widths match the hero slot (src/routes/** /articles/$slug.tsx: 100vw
 * minus 32 px on phones, 760 px from lg up): 480 for 1x phones, 672 for the
 * 380 px slot at 1.75x (Lighthouse's mobile device), 960 for 2x phones and
 * 1x desktops. Committed files, like the heroes themselves; run after adding
 * a hero. Existing variants newer than their source are left alone, so
 * re-running changes nothing. `--force` rewrites them all.
 *
 *   node scripts/generate-hero-variants.mjs [--force]
 */
import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const HERO_VARIANT_WIDTHS = [480, 672, 960];
const DIR = "public/articles";
const QUALITY = 75;
const force = process.argv.includes("--force");

const heroes = readdirSync(DIR).filter((f) => f.endsWith(".webp") && !/-(card|\d+)\.webp$/.test(f));

let written = 0;
for (const file of heroes) {
  const src = join(DIR, file);
  const { width, height } = await sharp(src).metadata();
  if (width !== 1280 || height !== 720)
    throw new Error(`${src} is ${width}x${height}, expected 1280x720`);
  for (const w of HERO_VARIANT_WIDTHS) {
    const out = join(DIR, file.replace(/\.webp$/, `-${w}.webp`));
    if (!force && existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs) continue;
    await sharp(src)
      .resize(w, Math.round((w * 9) / 16))
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(out);
    written++;
  }
}
console.log(`✓ hero variants: ${heroes.length} heroes, ${written} file(s) written`);
