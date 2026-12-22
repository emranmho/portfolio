import { api, type Project, type ProjectDetails } from "@/lib/api";
import saved from "@/lib/projects.saved.json";

/** What the pages need; the saved copy leaves the rest out. */
type ListedProject = Pick<
  Project,
  | "slug"
  | "name"
  | "summary"
  | "descriptionHtml"
  | "repoUrl"
  | "liveUrl"
  | "topPosition"
  | "details"
>;

export interface ProjectLink {
  href: string;
  label: string;
}

export interface SmallProject {
  slug: string;
  title: string;
  description: string;
  links: ProjectLink[];
}

export interface MainProject extends SmallProject {
  /** Absent until `details:` is written in the project's content file. */
  details: ProjectDetails | null;
  /** The text under the frontmatter in the content file, as HTML. */
  html: string;
}

/** A project with its own page at /work/<slug>. */
export type DetailedProject = MainProject & { details: ProjectDetails };

export function hasPage(project: MainProject): project is DetailedProject {
  return project.details !== null;
}

const SITE_LINKS: Record<string, ProjectLink[]> = {
  "portfolio-api": [
    { href: "/playground", label: "Try the API" },
    { href: "/status", label: "See live status" },
  ],
};

/**
 * Projects for the home and Work pages. Those with a topPosition or details are
 * the main ones; the API already returns them in display order.
 */
export async function getProjects(): Promise<{
  main: MainProject[];
  small: SmallProject[];
}> {
  const live = await api.projects();
  // No details means the API is down or older than this site.
  const projects: ListedProject[] = live?.some((p) => p.details) ? live : saved;

  const main: MainProject[] = [];
  const small: SmallProject[] = [];
  for (const p of projects) {
    const project = {
      slug: p.slug,
      title: p.name,
      description: p.summary,
      links: linksFor(p),
    };
    if (p.details || p.topPosition != null) {
      main.push({ ...project, details: p.details, html: p.descriptionHtml });
    } else {
      small.push(project);
    }
  }
  return { main, small };
}

function linksFor(p: ListedProject): ProjectLink[] {
  if (SITE_LINKS[p.slug]) return SITE_LINKS[p.slug];
  const links: ProjectLink[] = [];
  // A link to this site's own home page would lead nowhere new.
  if (p.liveUrl && p.liveUrl !== "https://emran.blog") {
    links.push({ href: p.liveUrl, label: `Visit ${new URL(p.liveUrl).hostname}` });
  }
  if (p.repoUrl) links.push({ href: p.repoUrl, label: `${p.name} on GitHub` });
  return links;
}
