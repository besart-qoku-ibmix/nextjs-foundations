import Link from "next/link";
import { Suspense } from "react";
import { LogoMark } from "./icons";
import { SubscriptionStatus } from "./subscription-status";

export const SiteHeader = () => (
  <header className="border-b bg-background">
    <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-2">
      <div className="flex items-center gap-4 sm:gap-8">
        <Link className="flex items-center gap-2.5 font-semibold" href="/">
          <LogoMark className="size-5" />
          Vercel Daily
        </Link>
        <nav
          aria-label="Primary"
          className="flex gap-4 text-muted-foreground sm:gap-6"
        >
          <Link className="transition-colors hover:text-foreground" href="/">
            Home
          </Link>
          <Link
            className="transition-colors hover:text-foreground"
            href="/search"
          >
            Search
          </Link>
        </nav>
      </div>
      <Suspense fallback={<div className="h-8 w-28" />}>
        <SubscriptionStatus />
      </Suspense>
    </div>
  </header>
);
