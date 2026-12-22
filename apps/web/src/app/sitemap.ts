import type { MetadataRoute } from "next";
import { api } from "@/lib/api";

const SITE = "https://emran.blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await api.articles();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/experience`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/work`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/writing`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/playground`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/status`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = (articles ?? []).map((a) => ({
    url: `${SITE}/writing/${a.slug}`,
    lastModified: new Date(a.publishedAtUtc),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
