import type { HeroPhotoSource } from "@/components/site/HeroPhoto";
import type { Lang } from "@/lib/locales";
// QuickBooks: https://www.pexels.com/photo/focused-ethnic-joiner-working-on-laptop-in-workshop-5973964/
// Author: Ono Kosuki (https://www.pexels.com/@ono-kosuki/)
// License: Pexels License (https://www.pexels.com/license/): free for commercial
// use, no attribution required. Cropped to 16:9, a speaker's brand name in the
// background blurred out, WebP q80.
import joiner800 from "@/assets/integrations/joiner-laptop-workshop-800.webp";
import joiner1200 from "@/assets/integrations/joiner-laptop-workshop-1200.webp";
import joiner1600 from "@/assets/integrations/joiner-laptop-workshop-1600.webp";
// Xero: https://www.pexels.com/photo/focused-woman-in-apron-using-laptop-4353586/
// Author: Ketut Subiyanto (https://www.pexels.com/@ketut-subiyanto/)
// License: Pexels License, as above. Cropped to 16:9, white balance warmed, WebP q80.
import cafe800 from "@/assets/integrations/cafe-owner-laptop-counter-800.webp";
import cafe1200 from "@/assets/integrations/cafe-owner-laptop-counter-1200.webp";
import cafe1600 from "@/assets/integrations/cafe-owner-laptop-counter-1600.webp";
// FreshBooks: https://unsplash.com/photos/a-man-sitting-at-a-table-using-a-laptop-computer-ouf1Fp143XU
// Author: Samsung Memory (https://unsplash.com/@samsungmemory)
// License: Unsplash License (https://unsplash.com/license): free for commercial
// use, no attribution required. Cropped to 16:9, WebP q80.
import desk800 from "@/assets/integrations/freelancer-laptop-wooden-desk-800.webp";
import desk1200 from "@/assets/integrations/freelancer-laptop-wooden-desk-1200.webp";
import desk1600 from "@/assets/integrations/freelancer-laptop-wooden-desk-1600.webp";

const photo = (w800: string, w1200: string, w1600: string): HeroPhotoSource => ({
  src: w1600,
  srcSet: `${w800} 800w, ${w1200} 1200w, ${w1600} 1600w`,
  width: 1600,
  height: 900,
});

type IntegrationPhoto = { photo: HeroPhotoSource; alt: Record<Lang, string> };

/** Hero photos of /ca and /fr/integrations/*, and their schema's primary image. */
export const QBO_PHOTO: IntegrationPhoto = {
  photo: photo(joiner800, joiner1200, joiner1600),
  alt: {
    en: "Joiner typing on a laptop at a workbench, with paper and hand tools beside him",
    fr: "Menuisier travaillant à l'ordinateur portable sur un établi, avec du papier et des outils à côté de lui",
  },
};

export const XERO_PHOTO: IntegrationPhoto = {
  photo: photo(cafe800, cafe1200, cafe1600),
  alt: {
    en: "Woman in an apron using a laptop on a café counter, next to an espresso machine and a cup of coffee",
    fr: "Femme en tablier utilisant un ordinateur portable sur le comptoir d'un café, près d'une machine à espresso et d'une tasse",
  },
};

export const FRESHBOOKS_PHOTO: IntegrationPhoto = {
  photo: photo(desk800, desk1200, desk1600),
  alt: {
    en: "Smiling man working on a laptop at a wooden desk, with a camera beside him and plants behind",
    fr: "Homme souriant travaillant à l'ordinateur portable sur un bureau en bois, un appareil photo à côté de lui et des plantes derrière",
  },
};
