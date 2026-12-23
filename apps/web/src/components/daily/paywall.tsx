import type { Article } from "@/lib/daily/types";
import { ArticleContent } from "./article-content";
import { LockIcon } from "./icons";
import { SubscribeButton } from "./subscription-buttons";

const TEASER_BLOCKS = 2;

/** Only the opening of the article; never the full content. */
export const ArticleTeaser = ({ article }: { article: Article }) => (
  <div className="relative max-h-72 overflow-hidden">
    <ArticleContent blocks={article.content.slice(0, TEASER_BLOCKS)} />
    <div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background to-transparent"
    />
  </div>
);

export const Paywall = ({ article }: { article: Article }) => (
  <div className="space-y-8">
    <ArticleTeaser article={article} />
    <section
      aria-labelledby="paywall-heading"
      className="flex flex-col items-center gap-4 rounded-xl border bg-muted/40 p-8 text-center"
    >
      <LockIcon className="size-8" />
      <h2 className="font-bold text-2xl tracking-tight" id="paywall-heading">
        Subscribe to keep reading
      </h2>
      <p className="max-w-md text-muted-foreground">
        Subscribe to Vercel Daily for free to unlock the full article and every
        story we publish.
      </p>
      <SubscribeButton className="h-11 px-6" size="lg">
        Subscribe
      </SubscribeButton>
    </section>
  </div>
);
