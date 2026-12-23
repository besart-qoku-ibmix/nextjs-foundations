import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleCard } from "@/components/daily/article-card";
import { SearchForm } from "@/components/daily/search-form";
import { getArticles, getCategories } from "@/lib/daily/api";
import { formatCategory } from "@/lib/daily/format";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Vercel Daily articles by keyword or category.",
};

type SearchParams = Promise<{
  q?: string | string[];
  category?: string | string[];
}>;

const MAX_SEARCH_RESULTS = 5;
const DEFAULT_RESULTS = 6;

const first = (value?: string | string[]) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

async function SearchResults({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = first(params.q).trim();
  const categories = await getCategories();
  const requestedCategory = first(params.category);
  const category = categories.some((item) => item.slug === requestedCategory)
    ? requestedCategory
    : "";
  const isFiltered = query !== "" || category !== "";

  const articles = await getArticles({
    search: query || undefined,
    category: category || undefined,
    limit: isFiltered ? MAX_SEARCH_RESULTS : DEFAULT_RESULTS,
  });

  let heading = "Recent articles";
  if (isFiltered) {
    const scope = category ? ` in ${formatCategory(category)}` : "";
    const term = query ? ` for “${query}”` : "";
    heading = `${articles.length} ${articles.length === 1 ? "result" : "results"}${term}${scope}`;
  }

  return (
    <section aria-labelledby="results-heading" className="mt-12">
      <h2 className="mb-8 font-semibold text-xl" id="results-heading">
        {heading}
      </h2>
      {articles.length === 0 ? (
        <p className="rounded-xl border border-dashed p-12 text-center text-muted-foreground">
          No articles matched your search. Try a different keyword or category.
        </p>
      ) : (
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard article={article} key={article.id} />
          ))}
        </div>
      )}
    </section>
  );
}

const ResultsSkeleton = () => (
  <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
    {["a", "b", "c"].map((key) => (
      <div className="animate-pulse space-y-4" key={key}>
        <div className="aspect-video rounded-xl bg-muted" />
        <div className="h-4 w-1/2 rounded bg-muted" />
        <div className="h-6 rounded bg-muted" />
      </div>
    ))}
  </div>
);

async function SearchControls() {
  const categories = await getCategories();
  return <SearchForm categories={categories} />;
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="mb-8 font-bold text-4xl tracking-tight md:text-5xl">
        Search
      </h1>
      {/* useSearchParams in the form requires a Suspense boundary */}
      <Suspense fallback={<div className="h-12" />}>
        <SearchControls />
      </Suspense>
      <Suspense fallback={<ResultsSkeleton />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
