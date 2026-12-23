import Link from "next/link";

export default function ArticleNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="font-bold text-4xl tracking-tight">Article not found</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        We couldn't find the article you were looking for.
      </p>
      <Link className="mt-8 inline-block underline" href="/search">
        Browse all articles
      </Link>
    </div>
  );
}
