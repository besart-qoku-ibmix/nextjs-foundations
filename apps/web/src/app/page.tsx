import { buttonVariants } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArticleCard } from "@/components/daily/article-card";
import { ArrowRightIcon } from "@/components/daily/icons";
import { SubscribeButton } from "@/components/daily/subscription-buttons";
import { getArticles } from "@/lib/daily/api";
import { isSubscribed } from "@/lib/daily/subscription";
import type { Article } from "@/lib/daily/types";

export const metadata: Metadata = {
  title: {
    absolute: "Vercel Daily | News and insights for modern web developers",
  },
  alternates: { canonical: "/" },
};

const heroButton = "h-12 rounded-lg px-6 text-base";

async function HeroSubscribe() {
  if (await isSubscribed()) {
    return (
      <p className="flex h-12 items-center px-2 text-muted-foreground">
        You're subscribed
      </p>
    );
  }
  return (
    <SubscribeButton className={heroButton} size="lg" variant="outline">
      Subscribe
    </SubscribeButton>
  );
}

function HeroVisual({ articles }: { articles: Article[] }) {
  const story = articles[0];
  if (!story) {
    return null;
  }

  return (
    <Link
      className="group relative block aspect-video overflow-hidden rounded-xl border bg-muted"
      href={`/articles/${story.slug}`}
    >
      <Image
        alt={story.title}
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        fill
        preload
        sizes="(min-width: 1152px) 560px, (min-width: 1024px) 45vw, 100vw"
        src={story.image}
      />
    </Link>
  );
}

export default async function HomePage() {
  const articles = await getArticles({ featured: true, limit: 6 });

  return (
    <div className="mx-auto max-w-6xl px-6">
      <section className="grid items-center gap-12 pt-12 pb-16 md:pt-20 md:pb-24 lg:grid-cols-2">
        <div>
          <p className="mb-8 text-muted-foreground text-sm uppercase tracking-[0.2em]">
            The Vercel Daily
          </p>
          <h1 className="font-bold text-5xl leading-[1.05] tracking-tighter md:text-6xl">
            News and insights for modern web developers.
          </h1>
          <p className="mt-8 max-w-2xl text-muted-foreground text-xl leading-relaxed">
            Changelogs, engineering deep dives, customer stories, and community
            updates — all in one place.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              className={cn(buttonVariants({ size: "lg" }), heroButton)}
              href="/search"
            >
              Browse articles
              <ArrowRightIcon />
            </Link>
            <Suspense fallback={<div className="h-12 w-32" />}>
              <HeroSubscribe />
            </Suspense>
          </div>
        </div>
        <HeroVisual articles={articles} />
      </section>

      <section aria-labelledby="featured-heading">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2
              className="font-bold text-3xl tracking-tight"
              id="featured-heading"
            >
              Featured
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Handpicked stories from the team.
            </p>
          </div>
          <Link
            className="text-lg text-muted-foreground transition-colors hover:text-foreground"
            href="/search"
          >
            View all
          </Link>
        </div>
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard article={article} key={article.id} />
          ))}
        </div>
      </section>
    </div>
  );
}
