import type { MetadataRoute } from "next";
import { getProjects, hasPage } from "@/lib/projects";

const SITE = "https://emran.blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { main } = await getProjects();
  return [
    { url: SITE, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/experience`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/work`, changeFrequency: "monthly", priority: 0.8 },
    ...main.filter(hasPage).map((p) => ({
      url: `${SITE}/work/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE}/playground`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/status`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
