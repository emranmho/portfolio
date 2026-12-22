import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { api, ApiError, type ArticleDetail } from "@/lib/api";
import { Badge } from "@/components/Badge";
import { formatDate } from "@/lib/format";
import { highlightArticleHtml } from "@/lib/highlight";

async function getArticle(slug: string): Promise<ArticleDetail | null> {
  try {
    return await api.article(slug);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) notFound();
    throw err;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  return {
    title: article?.title ?? slug,
    description: article?.summary,
  };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return (
      <p className="my-12 border border-border bg-surface p-4 text-text-dim">
        This article can&apos;t be loaded right now. Please try again shortly.
      </p>
    );
  }

  const html = await highlightArticleHtml(article.html);

  return (
    <article className="pb-24 pt-8">
      <Link
        href="/notes"
        className="text-text-dim hover:text-accent"
      >
        ← All writing
      </Link>

      <header className="mt-6 max-w-[720px]">
        <h1 className="text-[clamp(32px,4vw,44px)] font-semibold leading-[1.1] tracking-[-0.035em]">
          {article.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] text-text-dim">
          <span>{formatDate(article.publishedAtUtc)}</span>
          <span>{article.readingTimeMinutes} min read</span>
          <span className="flex gap-1.5">
            {article.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </span>
        </div>
      </header>

      <div
        className="prose mt-8 max-w-[720px]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </article>
  );
}
