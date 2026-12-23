import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleCard } from "@/components/daily/article-card";
import { ArticleContent } from "@/components/daily/article-content";
import { ArticleTeaser, Paywall } from "@/components/daily/paywall";
import { getArticle, getArticles, getTrendingArticles } from "@/lib/daily/api";
import { formatCategory, formatDate } from "@/lib/daily/format";
import { isSubscribed } from "@/lib/daily/subscription";
import type { Article } from "@/lib/daily/types";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const articles = await getArticles({ limit: 100 });
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) {
    return { title: "Article not found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      tags: article.tags,
      images: [{ url: article.image, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

/** Full content for subscribers; teaser + call to action for everyone else. */
async function ArticleBody({ article }: { article: Article }) {
  if (await isSubscribed()) {
    return <ArticleContent blocks={article.content} />;
  }
  return <Paywall article={article} />;
}

async function TrendingArticles({ excludeId }: { excludeId: string }) {
  const articles = await getTrendingArticles(excludeId);

  return (
    <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {articles.map((article) => (
        <ArticleCard article={article} key={article.id} />
      ))}
    </div>
  );
}

const TrendingSkeleton = () => (
  <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
    {["a", "b", "c", "d"].map((key) => (
      <div className="animate-pulse space-y-4" key={key}>
        <div className="aspect-video rounded-xl bg-muted" />
        <div className="h-4 w-1/2 rounded bg-muted" />
        <div className="h-6 rounded bg-muted" />
      </div>
    ))}
  </div>
);

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) {
    notFound();
  }

  return (
    <>
      <article className="mx-auto max-w-3xl px-6 pt-16">
        <header className="space-y-6">
          <p className="flex items-center gap-2 text-muted-foreground text-sm uppercase tracking-wider">
            <Link
              className="hover:text-foreground"
              href={`/search?category=${article.category}`}
            >
              {formatCategory(article.category)}
            </Link>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
          </p>
          <h1 className="font-bold text-4xl leading-tight tracking-tight md:text-5xl">
            {article.title}
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed">
            {article.excerpt}
          </p>
          <p className="text-sm">
            By <span className="font-medium">{article.author.name}</span>
          </p>
        </header>

        <div className="relative my-10 aspect-video overflow-hidden rounded-xl border bg-muted">
          <Image
            alt={article.title}
            className="object-cover"
            fill
            preload
            sizes="(min-width: 768px) 768px, 100vw"
            src={article.image}
          />
        </div>

        <Suspense fallback={<ArticleTeaser article={article} />}>
          <ArticleBody article={article} />
        </Suspense>

        {article.tags.length > 0 ? (
          <ul aria-label="Tags" className="mt-12 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li
                className="rounded-full border px-3 py-1 text-muted-foreground text-sm"
                key={tag}
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </article>

      <section
        aria-labelledby="trending-heading"
        className="mx-auto mt-24 max-w-6xl px-6"
      >
        <h2
          className="mb-10 font-bold text-3xl tracking-tight"
          id="trending-heading"
        >
          Trending
        </h2>
        <Suspense fallback={<TrendingSkeleton />}>
          <TrendingArticles excludeId={article.id} />
        </Suspense>
      </section>
    </>
  );
}
