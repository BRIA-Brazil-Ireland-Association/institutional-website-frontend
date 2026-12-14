"use client";

import { Button } from "@/components/ui/button";
import Skeleton from "@/components/ui/skeleton";
import { formatArticleDate } from "@/helpers/format-article-date";
import { renderEmphasizedText } from "@/helpers/render-emphasized-text";
import { useArticle } from "@/services/api/articles";
import { getMediaUrl, getText } from "@/services/content";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleComments } from "./article-comments";

const copy = {
  en: {
    error: "We couldn't load this article right now. Please try again later.",
  },
  "pt-BR": {
    error:
      "Não foi possível carregar este artigo agora. Tente novamente mais tarde.",
  },
} as const;

type ContentImage = {
  alt: string;
  src: string;
  caption?: string;
};

type ContentBlock =
  | { type: "text"; text: string }
  | { type: "image"; image: ContentImage }
  | { type: "gallery"; images: ContentImage[] }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; lines: string[] }
  | { type: "button"; label: string; href: string }
  | {
      type: "row";
      image: ContentImage;
      text: string;
      side: "left" | "right";
    };

const imageLinePattern =
  /^!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)(?:\{(left|right|full|half)\})?$/;
const headingLinePattern = /^##\s+(.+)$/;
const listItemLinePattern = /^\*\s+(.+)$/;
const quoteLinePattern = /^>\s+(.+)$/;
const buttonLinePattern = /^\[([^\]]+)\]\(([^\s)]+)\)\{button\}$/;

const splitContentBlocks = (content: string) => {
  const blocks: ContentBlock[] = [];
  let buffer: string[] = [];
  let pendingRow: { image: ContentImage; side: "left" | "right" } | null = null;
  let rowLines: string[] = [];
  let previousLineWasQuote = false;

  const flushText = () => {
    const text = buffer.join("\n").replace(/^\n+|\n+$/g, "");
    if (text) {
      blocks.push({ type: "text", text });
    }
    buffer = [];
  };

  const flushRow = () => {
    if (pendingRow) {
      blocks.push({ type: "row", ...pendingRow, text: rowLines.join("\n") });
    }
    pendingRow = null;
    rowLines = [];
  };

  content.split("\n").forEach((line) => {
    if (pendingRow) {
      if (line.trim()) {
        rowLines.push(line);
        return;
      }
      if (rowLines.length > 0) {
        flushRow();
      }
      return;
    }

    const trimmedLine = line.trim();
    const headingMatch = trimmedLine.match(headingLinePattern);

    if (headingMatch) {
      flushText();
      blocks.push({ type: "heading", text: headingMatch[1] });
      return;
    }

    const quoteMatch = trimmedLine.match(quoteLinePattern);

    if (quoteMatch) {
      flushText();
      const lastBlock = blocks[blocks.length - 1];
      if (lastBlock?.type === "quote" && previousLineWasQuote) {
        lastBlock.lines.push(quoteMatch[1]);
      } else {
        blocks.push({ type: "quote", lines: [quoteMatch[1]] });
      }
      previousLineWasQuote = true;
      return;
    }

    previousLineWasQuote = false;

    const listItemMatch = trimmedLine.match(listItemLinePattern);

    if (listItemMatch) {
      flushText();
      const lastBlock = blocks[blocks.length - 1];
      if (lastBlock?.type === "list") {
        lastBlock.items.push(listItemMatch[1]);
      } else {
        blocks.push({ type: "list", items: [listItemMatch[1]] });
      }
      return;
    }

    const buttonMatch = trimmedLine.match(buttonLinePattern);

    if (buttonMatch) {
      flushText();
      blocks.push({
        type: "button",
        label: buttonMatch[1],
        href: buttonMatch[2],
      });
      return;
    }

    const match = trimmedLine.match(imageLinePattern);

    if (!match) {
      buffer.push(line);
      return;
    }

    flushText();
    const [, alt, src, caption, align] = match;
    const image = { alt, src, caption };

    if (align === "left" || align === "right") {
      pendingRow = { image, side: align };
      return;
    }

    if (align === "half") {
      const lastBlock = blocks[blocks.length - 1];
      if (lastBlock?.type === "gallery") {
        lastBlock.images.push(image);
      } else {
        blocks.push({ type: "gallery", images: [image] });
      }
      return;
    }

    blocks.push({ type: "image", image });
  });

  flushRow();
  flushText();
  return blocks;
};

const getLocalizedHref = (href: string, locale: string) => {
  const localePrefix = `/${locale}`;

  if (href === localePrefix) {
    return "/";
  }

  return href.startsWith(`${localePrefix}/`)
    ? href.slice(localePrefix.length)
    : href;
};

const emphasisClassName = "font-semibold text-[#1a1a1a]";
const captionClassName = "mt-2 text-sm leading-snug text-[#6b6b6b]";

const ContentFigure = ({
  image,
  className,
  sizes = "(min-width: 768px) 360px, 100vw",
}: {
  image: ContentImage;
  className?: string;
  sizes?: string;
}) => (
  <figure className={className}>
    <Image
      alt={image.alt}
      className="h-auto w-full rounded-lg border border-[#e3e8e4]"
      height={720}
      sizes={sizes}
      src={image.src}
      width={1000}
    />
    {image.caption && (
      <figcaption className={captionClassName}>
        {renderEmphasizedText(image.caption, emphasisClassName)}
      </figcaption>
    )}
  </figure>
);

export const ArticleDetail = ({
  locale,
  slug,
}: {
  locale: string;
  slug: string;
}) => {
  const { data: article, isPending, isError } = useArticle({ locale, slug });
  const t = copy[locale as keyof typeof copy] ?? copy.en;

  if (isPending) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="mt-4 h-80" />
        <Skeleton className="mt-4 h-40" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-base text-[#3d3d3d]">{t.error}</p>
      </div>
    );
  }

  if (!article) {
    notFound();
  }

  const imageUrl = getMediaUrl(article.coverImage);
  const formattedDate = formatArticleDate(article.date, locale);

  return (
    <div className="relative overflow-hidden bg-white text-black">
      <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-medium text-[#1a1a1a] sm:text-5xl">
          {article.title}
        </h1>

        {article.subtitle && (
          <p className="mt-4 text-lg leading-relaxed text-[#3d3d3d] sm:text-xl">
            {article.subtitle}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#3d3d3d]">
          {formattedDate && <span>{formattedDate}</span>}
          {article.author && formattedDate && <span aria-hidden="true">·</span>}
          {article.author && <span>{article.author}</span>}
        </div>

        {imageUrl && (
          <figure className="mt-6">
            <Image
              alt={
                getText(article.coverImage, "alternativeText") ?? article.title
              }
              className="h-auto w-full rounded-lg object-cover shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
              height={480}
              priority
              sizes="(min-width: 1024px) 768px, 100vw"
              src={imageUrl}
              width={768}
            />
            {article.coverCaption && (
              <figcaption className={captionClassName}>
                {renderEmphasizedText(article.coverCaption, emphasisClassName)}
              </figcaption>
            )}
          </figure>
        )}

        {article.content && (
          <div className="mt-8 text-base leading-relaxed text-[#3d3d3d] sm:text-lg">
            {splitContentBlocks(article.content).map((block, index) => {
              if (block.type === "image") {
                return (
                  <ContentFigure
                    className="[&:not(:first-child)]:mt-[1lh]"
                    image={block.image}
                    sizes="(min-width: 1024px) 768px, 100vw"
                    key={index}
                  />
                );
              }

              if (block.type === "heading") {
                return (
                  <h2
                    className="text-2xl font-medium text-[#1a1a1a] [&:not(:first-child)]:mt-[1.5lh]"
                    key={index}
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "quote") {
                const [quoteText, ...attributionLines] = block.lines;

                return (
                  <blockquote
                    className="border-l-4 border-[#169b62] py-1 pl-5 [&:not(:first-child)]:mt-[1lh]"
                    key={index}
                  >
                    <p className="text-lg leading-relaxed font-medium text-[#104722] italic sm:text-xl">
                      {renderEmphasizedText(quoteText, emphasisClassName)}
                    </p>
                    {attributionLines.length > 0 && (
                      <p className="mt-2 text-sm text-[#6b6b6b] sm:text-base">
                        {renderEmphasizedText(
                          attributionLines.join("\n"),
                          emphasisClassName,
                        )}
                      </p>
                    )}
                  </blockquote>
                );
              }

              if (block.type === "list") {
                return (
                  <ul
                    className="list-disc space-y-1 pl-6 [&:not(:first-child)]:mt-[1lh]"
                    key={index}
                  >
                    {block.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        {renderEmphasizedText(item, emphasisClassName)}
                      </li>
                    ))}
                  </ul>
                );
              }

              if (block.type === "button") {
                return (
                  <div className="[&:not(:first-child)]:mt-[1lh]" key={index}>
                    <Button href={getLocalizedHref(block.href, locale)}>
                      {block.label}
                    </Button>
                  </div>
                );
              }

              if (block.type === "gallery") {
                return (
                  <div
                    className="grid gap-6 sm:grid-cols-2 [&:not(:first-child)]:mt-[1lh]"
                    key={index}
                  >
                    {block.images.map((image) => (
                      <ContentFigure image={image} key={image.src} />
                    ))}
                  </div>
                );
              }

              if (block.type === "row") {
                return (
                  <div
                    className="grid gap-6 md:grid-cols-2 md:items-center md:gap-8 [&:not(:first-child)]:mt-[1lh]"
                    key={index}
                  >
                    <div className={block.side === "left" ? "md:order-2" : ""}>
                      {renderEmphasizedText(block.text, emphasisClassName)}
                    </div>
                    <ContentFigure
                      className={block.side === "left" ? "md:order-1" : ""}
                      image={block.image}
                    />
                  </div>
                );
              }

              return (
                <div className="[&:not(:first-child)]:mt-[1lh]" key={index}>
                  {renderEmphasizedText(block.text, emphasisClassName)}
                </div>
              );
            })}
          </div>
        )}

        {article.comments !== false && (
          <ArticleComments locale={locale} slug={slug} />
        )}
      </div>
    </div>
  );
};
