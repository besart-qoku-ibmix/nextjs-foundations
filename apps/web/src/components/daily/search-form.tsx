"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import type { Category } from "@/lib/daily/types";

const DEBOUNCE_MS = 400;
const MIN_AUTO_SEARCH_LENGTH = 3;

export function SearchForm({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const urlQuery = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const [query, setQuery] = useState(urlQuery);

  const navigate = (nextQuery: string, nextCategory: string) => {
    const next = new URLSearchParams();
    if (nextQuery) {
      next.set("q", nextQuery);
    }
    if (nextCategory) {
      next.set("category", nextCategory);
    }
    const qs = next.toString();
    startTransition(() => {
      router.replace(qs ? `${pathname}?${qs}` : pathname);
    });
  };

  // Search as you type: debounced, and only once there are enough characters.
  // Clearing the input resets immediately.
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed === urlQuery) {
      return;
    }
    if (trimmed !== "" && trimmed.length < MIN_AUTO_SEARCH_LENGTH) {
      return;
    }

    const next = new URLSearchParams();
    if (trimmed) {
      next.set("q", trimmed);
    }
    if (category) {
      next.set("category", category);
    }
    const qs = next.toString();

    const timeout = setTimeout(
      () => {
        startTransition(() => {
          router.replace(qs ? `${pathname}?${qs}` : pathname);
        });
      },
      trimmed === "" ? 0 : DEBOUNCE_MS
    );
    return () => clearTimeout(timeout);
  }, [query, urlQuery, category, pathname, router]);

  return (
    <div>
      <form
        aria-busy={isPending}
        aria-label="Search articles"
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          navigate(query.trim(), category);
        }}
      >
        <div className="flex-1">
          <label className="sr-only" htmlFor="search-query">
            Search articles
          </label>
          <input
            autoComplete="off"
            className="h-12 w-full rounded-lg border bg-background px-4 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            id="search-query"
            name="q"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles…"
            type="search"
            value={query}
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="search-category">
            Category
          </label>
          <select
            className="h-12 w-full rounded-lg border bg-background px-4 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            id="search-category"
            name="category"
            onChange={(event) => navigate(query.trim(), event.target.value)}
            value={category}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <button
          className="h-12 rounded-lg bg-primary px-6 font-medium text-primary-foreground"
          type="submit"
        >
          Search
        </button>
      </form>
      <p
        aria-live="polite"
        className="mt-3 flex h-5 items-center gap-2 text-muted-foreground text-sm"
        role="status"
      >
        {isPending ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />
            Searching…
          </>
        ) : null}
      </p>
    </div>
  );
}
