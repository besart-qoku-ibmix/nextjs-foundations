import { cacheLife } from "next/cache";
import Link from "next/link";
import { getCategories } from "@/lib/daily/api";
import { LogoMark } from "./icons";

// Reading the current date must happen inside a cache scope with Cache Components.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const categories = await getCategories();

  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:justify-between">
        <div className="max-w-xs space-y-3">
          <Link className="flex items-center gap-2.5 font-semibold" href="/">
            <LogoMark className="size-4" />
            Vercel Daily
          </Link>
          <p className="text-muted-foreground text-sm">
            News and insights for modern web developers.
          </p>
        </div>
        <nav aria-label="Categories">
          <h2 className="mb-3 font-medium text-sm">Categories</h2>
          <ul className="space-y-2 text-muted-foreground text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  className="transition-colors hover:text-foreground"
                  href={`/search?category=${category.slug}`}
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl border-t px-6 py-6 text-muted-foreground text-sm">
        © <CopyrightYear /> Vercel Daily. All rights reserved.
      </div>
    </footer>
  );
}
