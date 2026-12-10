import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { dateLabel } from "@/lib/metadata";
import type { Article } from "@/types/content";

export function ArticleCard({ article, row = false }: { article: Article; row?: boolean }) {
  return (
    <article className={row ? "article-row" : "article-card"} data-motion-reveal data-motion-card>
      <Photo photo={article.photo} decorative sizes={row ? "(max-width: 639px) 90vw, 240px" : "(max-width: 639px) 90vw, 40vw"} />
      <div className="article-copy">
        <p className="eyebrow">{article.category}</p>
        <h3><Link href={`/insights/${article.slug}`}>{article.title}</Link></h3>
        <p className="muted">{article.excerpt}</p>
        <p className="article-meta"><time dateTime={article.publishedAt}>{dateLabel(article.publishedAt)}</time><span>{article.minutes} min read</span></p>
      </div>
    </article>
  );
}
