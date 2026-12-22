export interface ArticleSection {
  id?: string;
  /** Inner HTML of the h2; absent for text before the first one. */
  heading?: string;
  html: string;
}

const H2 = /<h2(?:\s+id="([^"]*)")?[^>]*>([\s\S]*?)<\/h2>/g;

/**
 * Splits rendered article HTML at its h2 headings so each one can sit beside
 * its text. Drops a leading h1, which repeats the title the page shows.
 */
export function splitArticle(html: string): ArticleSection[] {
  const body = html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>/, "");
  const headings = [...body.matchAll(H2)];
  const sections: ArticleSection[] = [];

  const intro = body.slice(0, headings[0]?.index ?? body.length).trim();
  if (intro) sections.push({ html: intro });

  headings.forEach((h, i) => {
    const start = h.index + h[0].length;
    const end = headings[i + 1]?.index ?? body.length;
    sections.push({ id: h[1], heading: h[2], html: body.slice(start, end).trim() });
  });
  return sections;
}
