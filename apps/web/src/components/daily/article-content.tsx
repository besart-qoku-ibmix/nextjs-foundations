import Image from "next/image";
import type { ReactNode } from "react";
import type { ContentBlock } from "@/lib/daily/types";

const BOLD_PATTERN = /(\*\*[^*]+\*\*)/g;

/** Gives repeated values stable, unique keys without relying on array indexes. */
const withKeys = <T,>(items: T[], toKey: (item: T) => string) => {
  const seen = new Map<string, number>();
  return items.map((item) => {
    const base = toKey(item);
    const count = (seen.get(base) ?? 0) + 1;
    seen.set(base, count);
    return { key: `${base}#${count}`, item };
  });
};

/** The API sometimes returns `**bold**` markers inside text. */
const renderInline = (text: string): ReactNode =>
  withKeys(text.split(BOLD_PATTERN), (part) => part).map(({ key, item }) =>
    item.startsWith("**") && item.endsWith("**") ? (
      <strong key={key}>{item.slice(2, -2)}</strong>
    ) : (
      item
    )
  );

const renderBlock = (block: ContentBlock) => {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-lg text-foreground/90 leading-8">
          {renderInline(block.text)}
        </p>
      );
    case "heading":
      return block.level === 2 ? (
        <h2 className="mt-6 font-bold text-2xl tracking-tight">{block.text}</h2>
      ) : (
        <h3 className="mt-4 font-semibold text-xl tracking-tight">
          {block.text}
        </h3>
      );
    case "blockquote":
      return (
        <blockquote className="border-foreground border-l-4 pl-6 text-foreground/80 text-xl italic leading-8">
          {renderInline(block.text)}
        </blockquote>
      );
    case "unordered-list":
      return (
        <ul className="list-disc space-y-2 pl-6 text-lg text-foreground/90 leading-8">
          {withKeys(block.items, (item) => item).map(({ key, item }) => (
            <li key={key}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    case "ordered-list":
      return (
        <ol className="list-decimal space-y-2 pl-6 text-lg text-foreground/90 leading-8">
          {withKeys(block.items, (item) => item).map(({ key, item }) => (
            <li key={key}>{renderInline(item)}</li>
          ))}
        </ol>
      );
    case "image":
      return (
        <figure className="space-y-2">
          <Image
            alt={block.alt}
            className="h-auto w-full rounded-xl border"
            height={675}
            sizes="(min-width: 768px) 768px, 100vw"
            src={block.src}
            width={1200}
          />
          {block.caption ? (
            <figcaption className="text-center text-muted-foreground text-sm">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    default:
      return null;
  }
};

const blockKey = (block: ContentBlock) =>
  block.type === "unordered-list" || block.type === "ordered-list"
    ? `${block.type}:${block.items[0] ?? ""}`
    : `${block.type}:${block.type === "image" ? block.src : block.text}`;

export const ArticleContent = ({ blocks }: { blocks: ContentBlock[] }) => (
  <div className="space-y-6">
    {withKeys(blocks, blockKey).map(({ key, item }) => (
      <div key={key}>{renderBlock(item)}</div>
    ))}
  </div>
);
