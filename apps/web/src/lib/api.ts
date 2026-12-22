// Typed client for the Portfolio API. Types are mirrored by hand from
// Portfolio.Application/Dtos.cs — small enough not to need codegen
// (NSwag/openapi-ts is the at-scale answer).

const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:8080";

// Browser-side base URL (playground, status auto-refresh). NEXT_PUBLIC_ vars
// are inlined at build time; server-only API_BASE_URL never reaches the client.
export const PUBLIC_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export interface Whoami {
  name: string;
  role: string;
  location: string;
  site: string;
  api: string;
  docs: string;
  github: string;
  linkedin: string;
  devto: string;
  email: string;
  focus: string[];
  message: string;
}

export interface Health {
  status: string;
  version: string;
  gitSha: string;
  startedAtUtc: string;
  uptimeSeconds: number;
}

export interface DiagramBox {
  title: string;
  note: string;
  highlight: boolean;
}

export interface Diagram {
  label: string;
  /** Rows of boxes, joined by arrows from top to bottom. */
  rows: DiagramBox[][];
}

export interface ProjectDetails {
  company: string;
  role: string;
  builtWith: string;
  stat: { value: string; large: boolean } | null;
  result: string;
  diagram: Diagram | null;
  points: { title: string; text: string }[];
}

export interface Project {
  slug: string;
  name: string;
  summary: string;
  description: string;
  descriptionHtml: string;
  stack: string[];
  repoUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  /** Place among the main projects (1 is first); null for the smaller ones. */
  topPosition: number | null;
  details: ProjectDetails | null;
}

export interface EndpointMetrics {
  route: string;
  count: number;
  errorCount: number;
  avgMs: number;
  p50Ms: number;
  p95Ms: number;
  p99Ms: number;
}

export interface Deploy {
  gitSha: string;
  deployedAtUtc: string;
}

export interface MetricsSummary {
  processStartedUtc: string;
  uptimeSeconds: number;
  requestsToday: number;
  avgLatencyMs: number;
  p95LatencyMs: number;
  errorRatePercent: number;
  endpoints: EndpointMetrics[];
  deploys: Deploy[];
}

export interface SearchResult {
  type: "article" | "project";
  slug: string;
  title: string;
  snippet: string;
}

async function get<T>(path: string, revalidate = 60): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    next: { revalidate },
  });
  if (!res.ok) {
    throw new ApiError(path, res.status);
  }
  return res.json() as Promise<T>;
}

// null-returning variant so pages can degrade gracefully instead of 500ing
// when the API is unreachable (e.g. local web dev without the API running).
async function tryGet<T>(path: string, revalidate = 60): Promise<T | null> {
  try {
    return await get<T>(path, revalidate);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) throw err;
    console.error(`API unreachable: GET ${path}`, err);
    return null;
  }
}

export class ApiError extends Error {
  constructor(
    public readonly path: string,
    public readonly status: number,
  ) {
    super(`GET ${path} → ${status}`);
  }
}

export const api = {
  baseUrl: API_BASE_URL,
  whoami: () => tryGet<Whoami>("/api/whoami"),
  health: () => tryGet<Health>("/api/health", 30),
  projects: (stack?: string) =>
    tryGet<Project[]>(`/api/projects${stack ? `?stack=${encodeURIComponent(stack)}` : ""}`),
  project: (slug: string) => tryGet<Project>(`/api/projects/${slug}`),
  metrics: () => tryGet<MetricsSummary>("/api/metrics", 30),
};
