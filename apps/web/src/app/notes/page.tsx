import type { Metadata } from "next";
import { api } from "@/lib/api";
import { ArticleCard } from "@/components/ArticleCard";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on production problems, performance and software design.",
};

export default async function NotesPage() {
  const articles = await api.articles();

  return (
    <div className="pb-24 pt-8">
      <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.035em]">Writing</h1>
      <p className="mt-3 max-w-xl leading-relaxed text-text-dim">
        Notes on production problems, performance and software design.
      </p>

      {articles && articles.length > 0 ? (
        <div className="mt-8 max-w-3xl">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      ) : (
        <p className="mt-8 border border-border bg-surface p-4 text-text-dim">
          {articles ? "Nothing published yet." : "Articles can't be loaded right now. Please try again shortly."}
        </p>
      )}
    </div>
  );
}
