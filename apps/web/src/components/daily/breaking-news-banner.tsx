import Link from "next/link";
import { getBreakingNews } from "@/lib/daily/api";
import { AlertIcon } from "./icons";

export async function BreakingNewsBanner() {
  const news = await getBreakingNews();

  return (
    <aside aria-label="Breaking news" className="bg-foreground text-background">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-6">
        <AlertIcon className="size-5 shrink-0" />
        <span className="shrink-0 rounded-md bg-background px-2 py-0.5 font-bold text-foreground text-sm uppercase">
          Breaking
        </span>
        <Link
          className="font-medium hover:underline"
          href={`/articles/${news.articleId}`}
        >
          {news.headline}
        </Link>
      </div>
    </aside>
  );
}
