export interface HtmlSection {
  id?: string;
  /** Inner HTML of the h2; absent for text before the first one. */
  heading?: string;
  html: string;
}

const H2 = /<h2(?:\s+id="([^"]*)")?[^>]*>([\s\S]*?)<\/h2>/g;

/** Splits HTML at its h2 headings so each heading can sit beside its text. */
export function splitAtHeadings(html: string): HtmlSection[] {
  const headings = [...html.matchAll(H2)];
  const sections: HtmlSection[] = [];

  const intro = html.slice(0, headings[0]?.index ?? html.length).trim();
  if (intro) sections.push({ html: intro });

  headings.forEach((h, i) => {
    const start = h.index + h[0].length;
    const end = headings[i + 1]?.index ?? html.length;
    sections.push({ id: h[1], heading: h[2], html: html.slice(start, end).trim() });
  });
  return sections;
}
