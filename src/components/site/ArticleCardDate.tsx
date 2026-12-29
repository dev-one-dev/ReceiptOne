import { formatArticleDate, wasUpdated, type Article } from "@/lib/articles";
import { formatFrArticleDate } from "@/lib/articles.fr";

/**
 * The date on a CA or FR article card: "Updated <date>" once the article was
 * updated after publishing, otherwise the publish date.
 */
export function ArticleCardDate({
  article,
  lang = "en",
}: {
  article: Article;
  lang?: "en" | "fr";
}) {
  const updated = wasUpdated(article);
  const iso = updated ? article.updatedAt! : article.publishedAt;
  const date = lang === "fr" ? formatFrArticleDate(iso) : formatArticleDate(iso);
  const prefix = !updated ? "" : lang === "fr" ? "Mis à jour le " : "Updated ";
  return <time dateTime={iso}>{prefix + date}</time>;
}
