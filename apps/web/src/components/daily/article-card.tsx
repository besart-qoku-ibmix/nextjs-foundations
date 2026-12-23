import Image from "next/image";
import Link from "next/link";
import { formatCategory, formatDate } from "@/lib/daily/format";
import type { Article } from "@/lib/daily/types";

export const ArticleCard = ({
  article,
  preload = false,
}: {
  article: Article;
  preload?: boolean;
}) => (
  <article className="group relative flex flex-col gap-4">
    <div className="relative aspect-video overflow-hidden rounded-xl border bg-muted">
      <Image
        alt=""
        className="object-cover"
        fill
        preload={preload}
        sizes="(min-width: 1152px) 368px, (min-width: 768px) 33vw, 100vw"
        src={article.image}
      />
    </div>
    <p className="flex items-center gap-2 text-muted-foreground text-sm uppercase tracking-wider">
      <span>{formatCategory(article.category)}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={article.publishedAt}>
        {formatDate(article.publishedAt)}
      </time>
    </p>
    <h3 className="font-semibold text-xl leading-snug tracking-tight">
      <Link
        className="after:absolute after:inset-0 group-hover:underline"
        href={`/articles/${article.slug}`}
      >
        {article.title}
      </Link>
    </h3>
    <p className="line-clamp-2 text-muted-foreground">{article.excerpt}</p>
  </article>
);
