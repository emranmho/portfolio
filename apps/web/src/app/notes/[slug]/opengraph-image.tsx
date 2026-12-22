import { ImageResponse } from "next/og";
import { api } from "@/lib/api";
import { profile } from "@/lib/profile";

export const alt = "Article on emran.blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let title = slug;
  let readingTime = 0;
  try {
    const article = await api.article(slug);
    if (article) {
      title = article.title;
      readingTime = article.readingTimeMinutes;
    }
  } catch {
    // Unknown slug or API down — fall back to the slug as title.
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#ffffff",
          color: "#17181a",
          padding: 72,
          borderBottom: "20px solid #1d4ed8",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#5a5d62" }}>
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "auto",
            fontSize: title.length > 40 ? 64 : 80,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          {title}
        </div>
        {readingTime > 0 && (
          <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#5a5d62" }}>
            {`${readingTime} min read`}
          </div>
        )}
      </div>
    ),
    size,
  );
}
