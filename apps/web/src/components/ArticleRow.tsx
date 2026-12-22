import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { ArticleSummary } from "@/lib/api";

export function ArticleRow({ article }: { article: ArticleSummary }) {
  return (
    <article className="flex flex-wrap gap-x-12 gap-y-1.5 border-t border-border py-7">
      <div className="min-w-0 flex-[1_1_400px] max-sm:basis-full">
        <h2 className="text-balance text-2xl font-semibold leading-[1.3] tracking-[-0.02em]">
          <Link
            href={`/writing/${article.slug}`}
            className="underline decoration-1 underline-offset-4 hover:text-accent"
          >
            {article.title}
          </Link>
        </h2>
        <p className="mt-1.5 text-[15px] text-text-dim">
          {formatDate(article.publishedAtUtc)} · {article.readingTimeMinutes} min
          read
        </p>
      </div>
      <p className="min-w-0 flex-[1.3_1_320px] text-pretty text-text-dim max-sm:basis-full">
        {article.summary}
      </p>
    </article>
  );
}
