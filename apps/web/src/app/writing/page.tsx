import type { Metadata } from "next";
import { ArticleRow } from "@/components/ArticleRow";
import { PageHeader } from "@/components/layout-blocks";
import { api } from "@/lib/api";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on production problems, performance and software design.",
};

export default async function WritingPage() {
  const articles = await api.articles();

  return (
    <div className="pb-20">
      <PageHeader title="Writing">
        Notes on production problems, performance and software design.
      </PageHeader>

      <div className="mt-14">
        {articles && articles.length > 0 ? (
          articles.map((a) => <ArticleRow key={a.slug} article={a} />)
        ) : (
          <p className="border-t border-border py-7 text-text-dim">
            {articles
              ? "Nothing published yet."
              : "Articles can't be loaded right now. Please try again shortly."}
          </p>
        )}
      </div>
    </div>
  );
}
