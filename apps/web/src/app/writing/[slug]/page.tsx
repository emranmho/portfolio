import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { api, ApiError, type ArticleDetail } from "@/lib/api";
import {
  Facts,
  PageHeader,
  SplitSection,
  textLink,
} from "@/components/layout-blocks";
import { splitArticle } from "@/lib/article-sections";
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

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, all] = await Promise.all([getArticle(slug), api.articles()]);

  if (!article) {
    return (
      <div className="pb-24">
        <BackLink />
        <p className="mt-6 text-text-dim">
          This article can&apos;t be loaded right now. Please try again shortly.
        </p>
      </div>
    );
  }

  const sections = splitArticle(await highlightArticleHtml(article.html));
  const more = (all ?? []).filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <article className="pb-14">
      <BackLink />
      <div className="-mt-5">
        <PageHeader title={article.title}>{article.summary}</PageHeader>
      </div>

      <Facts
        className="mt-11"
        items={[
          { label: "Published", value: formatDate(article.publishedAtUtc) },
          { label: "Reading time", value: `${article.readingTimeMinutes} min` },
          {
            label: "Topics",
            value: article.tags.map(topicName).join(", "),
          },
        ]}
      />

      <div className="mt-7">
        {sections.map((s, i) => (
          <SplitSection
            key={s.id ?? i}
            id={s.id}
            heading={
              s.heading && <span dangerouslySetInnerHTML={{ __html: s.heading }} />
            }
          >
            <div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} />
          </SplitSection>
        ))}

        {more.length > 0 && (
          <SplitSection heading="Read next">
            <ul>
              {more.map((a) => (
                <li
                  key={a.slug}
                  className="border-t border-border py-[22px] first:border-t-0 first:pt-0 last:pb-0"
                >
                  <Link href={`/writing/${a.slug}`} className={`text-xl ${textLink}`}>
                    {a.title}
                  </Link>
                  <p className="mt-1.5 max-w-[64ch] text-pretty text-text-dim">
                    {a.summary}
                  </p>
                </li>
              ))}
            </ul>
          </SplitSection>
        )}
      </div>
    </article>
  );
}

const TOPIC_NAMES: Record<string, string> = {
  "sql-server": "SQL Server",
  dotnet: ".NET",
};

function topicName(tag: string): string {
  const words = tag.replaceAll("-", " ");
  return TOPIC_NAMES[tag] ?? words.charAt(0).toUpperCase() + words.slice(1);
}

function BackLink() {
  return (
    <Link
      href="/writing"
      className={`mt-6 inline-flex min-h-11 items-center ${textLink}`}
    >
      Back to all writing
    </Link>
  );
}
