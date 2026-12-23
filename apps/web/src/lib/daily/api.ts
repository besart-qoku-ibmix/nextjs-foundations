import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import type { Article, BreakingNews, Category } from "./types";

const API_URL =
  process.env.VERCEL_DAILY_API_URL ??
  "https://vercel-daily-news-api.vercel.app/api";

/** Low-level fetch that adds the deployment-protection bypass header. */
export const apiFetch = (path: string, init: RequestInit = {}) => {
  const token = process.env.VERCEL_DAILY_API_TOKEN;
  if (!token) {
    throw new Error("VERCEL_DAILY_API_TOKEN is not set");
  }

  return fetch(`${API_URL}${path}`, {
    ...init,
    headers: { ...init.headers, "x-vercel-protection-bypass": token },
  });
};

const getData = async <T>(path: string): Promise<T> => {
  const res = await apiFetch(path);
  if (!res.ok) {
    throw new Error(`Vercel Daily API responded ${res.status} for ${path}`);
  }
  const body = (await res.json()) as { data: T };
  return body.data;
};

type ListArticlesOptions = {
  featured?: boolean;
  category?: string;
  search?: string;
  limit?: number;
};

export const getArticles = async (
  options: ListArticlesOptions = {}
): Promise<Article[]> => {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");

  const params = new URLSearchParams();
  if (options.featured) {
    params.set("featured", "true");
  }
  if (options.category) {
    params.set("category", options.category);
  }
  if (options.search) {
    params.set("search", options.search);
  }
  params.set("limit", String(options.limit ?? 20));

  return getData<Article[]>(`/articles?${params}`);
};

export const getArticle = async (idOrSlug: string): Promise<Article | null> => {
  "use cache";
  cacheLife("hours");
  cacheTag("articles", `article:${idOrSlug}`);

  const res = await apiFetch(`/articles/${encodeURIComponent(idOrSlug)}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Vercel Daily API responded ${res.status} for article`);
  }
  const body = (await res.json()) as { data: Article };
  return body.data;
};

export const getCategories = async (): Promise<Category[]> => {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");

  return getData<Category[]>("/categories");
};

/** Random on every request, so it is intentionally not cached. */
export const getTrendingArticles = (excludeId: string): Promise<Article[]> =>
  getData<Article[]>(
    `/articles/trending?exclude=${encodeURIComponent(excludeId)}`
  );

/** Random on every request, so it is intentionally not cached. */
export const getBreakingNews = (): Promise<BreakingNews> =>
  getData<BreakingNews>("/breaking-news");
