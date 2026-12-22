/**
 * The parts of the French articles index (/fr/articles). The grouping is not
 * written here: each French article goes to the part of its English original
 * (ARTICLE_PARTS, through `enSlug`), in the English display order, so a new
 * translation lands in the right part by itself. A part without a translated
 * article is left out and the rest are numbered in sequence. This file holds
 * only the French labels. No React imports.
 */
import { FR_ARTICLES, type FrArticle } from "@/lib/articles.fr";
import { ARTICLE_PARTS, type HubLink, type ResolvedPart } from "@/lib/articles.parts";

interface FrPartLabels {
  /** Anchor id of the part's section on /fr/articles. */
  id: string;
  title: string;
  subtitle: string;
}

/** Keyed by the English part's id. */
const FR_PART_LABELS: Record<string, FrPartLabels> = {
  filing: {
    id: "declaration",
    title: "Déclaration et notions fiscales",
    subtitle: "Ce qu'il faut produire, ce que vous pouvez déduire et les dates à respecter.",
  },
  bookkeeping: {
    id: "tenue-de-livres",
    title: "Tenue de livres au quotidien",
    subtitle: "De petites habitudes pour garder vos registres à jour toute l'année.",
  },
  receipts: {
    id: "recus",
    title: "Reçus et registres pour l'ARC",
    subtitle: "Quoi conserver, pendant combien de temps et comment appuyer une déduction.",
  },
  mileage: {
    id: "kilometrage",
    title: "Kilométrage et véhicule",
    subtitle:
      "Notez les kilomètres parcourus pour affaires et déduisez la part de votre véhicule qui sert à l'entreprise.",
  },
  compare: {
    id: "comparer",
    title: "Comparer les outils",
    subtitle: "ReceiptOne par rapport aux autres options.",
  },
};

/** The French page behind each English link card. */
const FR_LINKS: Record<string, HubLink> = {
  "/ca/tax-deadlines": {
    href: "/fr/echeances-fiscales",
    title: "Échéances fiscales des travailleurs autonomes au Canada",
    category: "Échéances",
    excerpt:
      "Les dates de production, de paiement, d'acomptes provisionnels et de TPS/TVH de l'année en cours.",
    image: {
      path: "/articles/tax-deadlines-card.webp",
      alt: "Gros plan d'un calendrier mural imprimé avec de grandes dates noires",
    },
  },
  "/ca/mileage-log-template": {
    href: "/fr/modele-registre-kilometrage",
    title: "Modèle gratuit de registre de kilométrage pour l'ARC",
    category: "Modèle",
    excerpt:
      "Un registre en format Excel ou en PDF à imprimer, qui calcule votre pourcentage d'utilisation pour l'entreprise.",
    image: {
      path: "/articles/mileage-log-template-card.webp",
      alt: "Carnet vierge ouvert avec un crayon, des lunettes et des photos de voyage sur une vieille carte",
    },
  },
};

/** The French parts, in order. Throws when an article, a part or a link card
 * has no French counterpart, so an omission fails the build. */
export function resolveFrArticleParts(articles: FrArticle[] = FR_ARTICLES): ResolvedPart[] {
  const byEnSlug = new Map(articles.map((a) => [a.enSlug, a]));
  const parts = ARTICLE_PARTS.map((part) => {
    const labels = FR_PART_LABELS[part.id];
    if (!labels) throw new Error(`articles.fr-parts: no French labels for "${part.id}"`);
    return {
      ...labels,
      articles: part.slugs.flatMap((slug) => byEnSlug.get(slug) ?? []),
      links: (part.links ?? []).map((l) => {
        const link = FR_LINKS[l.href];
        if (!link) throw new Error(`articles.fr-parts: no French page for "${l.href}"`);
        return link;
      }),
    };
  }).filter((p) => p.articles.length > 0);

  const placed = new Set(parts.flatMap((p) => p.articles.map((a) => a.slug)));
  for (const a of articles)
    if (!placed.has(a.slug)) throw new Error(`articles.fr-parts: "${a.slug}" is in no part`);

  return parts.map((p, i) => ({ ...p, number: String(i + 1).padStart(2, "0") }));
}
