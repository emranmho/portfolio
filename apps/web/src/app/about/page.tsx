import type { Metadata } from "next";
import Link from "next/link";
import { api } from "@/lib/api";
import { Badge } from "@/components/Badge";

export const metadata: Metadata = {
  title: "About",
};

const experience = [
  {
    role: "Software Engineer (Site Reliability)",
    company: "ReliSource",
    period: "Sep 2024 – Present",
    stack: ["dotnet", "csharp", "azure", "sqlserver", "dapper"],
    points: [
      "Built a .NET 10 batch migration system for a clinical-research platform that moved 60,000+ user accounts to Okta in a single run with zero data loss, using Dapper, OAuth 2.0 client credentials with cached tokens, and Polly retries with idempotent reprocessing.",
      "Own six .NET microservices communicating over Azure Service Bus; added dead-letter queue monitoring and Polly circuit breakers, reducing error rate by about 25% against the Application Insights baseline.",
      "Fixed N+1 queries and redesigned composite indexes and stored procedures across three high-traffic services, cutting average SQL Server query time by 40% (850 ms → 510 ms).",
      "Built observability with New Relic, Application Insights and Seq (dashboards, alert rules), cutting MTTR by about 20%; write post-mortems and runbooks for recurring failures.",
      "Redesigned multi-stage Docker builds in Azure DevOps with parallel tests and NuGet layer caching, cutting deployments from 45 to 30 minutes.",
    ],
  },
  {
    role: "Co-Founder & Lead Engineer",
    company: "SoftRitual",
    period: "Dec 2025 – Present · part-time",
    stack: ["dotnet", "postgresql", "nextjs", "react", "docker"],
    points: [
      "Lead a three-person team building and running two production products; own architecture, code review and CI/CD with GitHub Actions and Docker, backed by 2,100+ automated tests.",
      "ClothStore (ahdapparels.store): e-commerce storefront and back office handling 180–200 orders a month since July 2026; .NET 10 API, Next.js 16 and PostgreSQL, with race-safe checkout (idempotency keys, advisory locks, optimistic concurrency) and 65-permission access control.",
      "LendR: two-party lending and budget tracker for web and Android used by 85 active users; ASP.NET Core 10, React 19 and PostgreSQL, with serializable transactions that block concurrent overpayments and rotating device tokens for fingerprint sign-in.",
      "StockLine: inventory system for our stock business; with one other developer, led its move from a legacy ASP.NET MVC app to a Clean Architecture ASP.NET Core 10 API and React 19 SPA on PostgreSQL, with Docker and Playwright tests.",
    ],
  },
  {
    role: "Software Engineer",
    company: "BizzNTek Ltd.",
    period: "May 2023 – Sep 2024",
    stack: ["dotnet", "aspnet", "azure"],
    points: [
      "Built core modules of Altios, BizzNTek's workforce-management platform serving 6,000+ users (SOW spend monitoring, project assignment), cutting manual work by about 40%.",
      "Led migration of a multi-tenant SaaS app from ASP.NET MVC 4 (.NET Framework) to .NET 8, refactoring DI and HTTP clients (IHttpClientFactory) with a zero-downtime blue-green cutover and cutting Azure hosting cost 15%.",
      "Built an asynchronous order-processing pipeline on Azure Service Bus with dead-letter monitoring and Polly retries, raising throughput by about 20% under peak load.",
      "Implemented structured logging with Serilog and Application Insights using correlation IDs, reducing undiagnosed production failures by about 35%.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Apurba Global",
    period: "Nov 2022 – May 2023",
    stack: ["csharp", "win32"],
    points: [
      "Built the Bangla Screen Reader with Win32 UI Automation APIs, custom IAccessible COM wrappers and native DLL interop, bringing WCAG-compliant accessibility to 1,000+ visually impaired users.",
      "Raised accessibility API compatibility from 60% to 90% across modern .NET UI controls.",
      "Ran backlog grooming and sprint planning in a five-person team using Jira.",
    ],
  },
];

const skills = [
  {
    label: "Backend",
    value: "C#, .NET 10/8, ASP.NET Core (Web API, Minimal APIs), Entity Framework Core, Dapper, MediatR, LINQ",
  },
  {
    label: "Cloud & DevOps",
    value: "Azure (App Services, Functions, Service Bus, Azure SQL, Key Vault), Docker, Azure DevOps, GitHub Actions",
  },
  { label: "Databases", value: "SQL Server, PostgreSQL; query tuning and indexing" },
  {
    label: "Reliability & Security",
    value: "Polly, New Relic, Application Insights, Seq, Serilog, incident response; OAuth 2.0, Okta, JWT, RBAC",
  },
  { label: "Frontend & Testing", value: "React, Next.js, TypeScript; xUnit, Moq, Playwright" },
  {
    label: "Architecture",
    value: "Microservices, Vertical Slice Architecture, CQRS, event-driven messaging, idempotency and concurrency control",
  },
];

// All issued by New Relic. Keep `expired` current when a date passes.
const certifications = [
  { name: "New Relic Verified Foundation", dates: "Dec 15, 2026 – Dec 15, 2028", expired: false },
  { name: "Full Stack Observability Practitioner Exam", dates: "Nov 11, 2024 – Nov 11, 2026", expired: true },
  { name: "Observability Practitioner Badge", dates: "Sep 19, 2024 – Sep 19, 2026", expired: true },
  { name: "Observability Foundations Badge", dates: "Sep 12, 2024 – Sep 12, 2026", expired: true },
];

const contact = [
  { label: "email", value: "mhoemran@gmail.com", href: "mailto:mhoemran@gmail.com" },
  { label: "linkedin", value: "linkedin.com/in/emranmho", href: "https://www.linkedin.com/in/emranmho" },
  { label: "github", value: "github.com/emranmho", href: "https://github.com/emranmho" },
  { label: "dev.to", value: "dev.to/mohammodullah_emran_ceec4", href: "https://dev.to/mohammodullah_emran_ceec4" },
  { label: "location", value: "Dhaka, Bangladesh", href: null },
];

export default function AboutPage() {
  return (
    <div className="max-w-2xl py-12">
      <h1 className="font-mono text-2xl font-semibold">
        <span className="text-accent">$</span> whoami
      </h1>

      <section className="mt-8">
        <p className="leading-relaxed">
          I&apos;m a Software Engineer working in Site Reliability at ReliSource,
          where I build and run .NET services on Azure for a US-based product. My
          work sits between development and operations: microservices on Azure
          Service Bus, SQL Server tuning, observability with New Relic,
          Application Insights and Seq, and safe releases through Azure DevOps.
          Recently I led the migration of 60,000+ user accounts to Okta in a
          single run with zero data loss.
        </p>
        <p className="mt-4 leading-relaxed text-text-dim">
          Outside my day job I co-founded SoftRitual with a friend. We&apos;re a
          team of three building and running our own products:
        </p>
        <ul className="mt-2 space-y-1.5 leading-relaxed text-text-dim">
          <li>
            <span className="text-accent">— </span>
            ClothStore: the e-commerce platform and back office for AHD Apparels
            (
            <a
              href="https://ahdapparels.store"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              ahdapparels.store
            </a>
            ), handling about 200 orders a month on .NET 10, PostgreSQL and
            Next.js
          </li>
          <li>
            <span className="text-accent">— </span>
            LendR: a two-party lending and budget tracker for web and Android,
            used by 85 active users
          </li>
        </ul>
        <p className="mt-4 leading-relaxed text-text-dim">
          What I enjoy most: concurrency and data-integrity problems, reliability
          engineering, and turning slow or fragile systems into dependable ones.
        </p>
        <p className="mt-4 leading-relaxed text-text-dim">
          Tech: C#, .NET, ASP.NET Core, EF Core, Dapper, SQL Server, PostgreSQL,
          Azure, Docker, GitHub Actions, React, Next.js, TypeScript.
        </p>
        <p className="mt-4 leading-relaxed text-text-dim">
          Open to Software Engineer, .NET Backend and Site Reliability roles.
        </p>
        {/* TODO(emran): replace with the latest PDF exported from Reactive Resume
            (a web copy without phone or street address), then restore this link.
        <div className="mt-6">
          <a
            href="/resume.pdf"
            download="Mohammodullah_Emran_Resume.pdf"
            className="inline-flex items-center gap-2 rounded border border-transparent bg-accent px-4 py-2 font-mono text-sm font-semibold text-bg transition-colors hover:opacity-90"
          >
            resume ↓
          </a>
        </div>
        */}
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-lg font-semibold">
          <span className="text-text-dim">## </span>Experience
        </h2>
        <div className="mt-5 space-y-8 border-l border-border pl-5">
          {experience.map((job) => (
            <div key={`${job.company}-${job.period}`} className="relative">
              <span className="absolute -left-[26px] top-1.5 h-2 w-2 rounded-full bg-accent" />
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-mono font-semibold">{job.role}</h3>
                <span className="font-mono text-xs text-text-dim">
                  {job.company} · {job.period}
                </span>
              </div>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-text-dim">
                {job.points.map((point) => (
                  <li key={point}>
                    <span className="text-accent">— </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {job.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-lg font-semibold">
          <span className="text-text-dim">## </span>Skills
        </h2>
        <dl className="mt-4 space-y-3 text-sm leading-relaxed">
          {skills.map((s) => (
            <div key={s.label}>
              <dt className="font-mono text-text-dim">{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-lg font-semibold">
          <span className="text-text-dim">## </span>Education
        </h2>
        <div className="mt-4 text-sm leading-relaxed">
          <h3 className="font-mono font-semibold">
            American International University-Bangladesh (AIUB)
          </h3>
          <p className="text-text-dim">
            B.Sc. in Computer Science &amp; Engineering · CGPA 3.63 / 4.00 · 2019
            – 2022
          </p>
          <p className="text-text-dim">Member, AIUB Computer Club</p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-lg font-semibold">
          <span className="text-text-dim">## </span>Certifications
        </h2>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed">
          {certifications.map((c) => (
            <li key={c.name} className={c.expired ? "text-text-dim" : undefined}>
              <span className="text-accent">— </span>
              {c.name} · New Relic · {c.dates}
              {c.expired && " · expired"}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-lg font-semibold">
          <span className="text-text-dim">## </span>Philosophy
        </h2>
        <ul className="mt-4 space-y-2 font-mono text-sm leading-relaxed">
          <li>
            <span className="text-accent">→</span> Prove, don&apos;t claim.
          </li>
          <li>
            <span className="text-accent">→</span> Proportionate architecture —
            knowing when <em>not</em> to use a tool is the senior signal.
          </li>
          <li>
            <span className="text-accent">→</span> Never half-built. Deployed
            beats planned.
          </li>
          <li>
            <span className="text-accent">→</span> Honest beats impressive.
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-lg font-semibold">
          <span className="text-text-dim">## </span>How this site works
        </h2>
        <p className="mt-3 leading-relaxed text-text-dim">
          Every byte here is served by a .NET 10 API — content ingested from
          git, metrics collected by custom middleware into SQLite, deployed by
          Dokploy behind Traefik with tests gating every deploy. The full
          write-up:{" "}
          <Link
            href="/notes/how-this-portfolio-works"
            className="text-accent underline underline-offset-4"
          >
            How this portfolio works
          </Link>
          .
        </p>
        <p className="mt-4 border border-border bg-surface p-3 font-mono text-sm text-text-dim">
          <span className="text-accent">$</span> curl {api.baseUrl}/api/whoami
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-mono text-lg font-semibold">
          <span className="text-text-dim">## </span>Contact
        </h2>
        <dl className="mt-4 space-y-2 font-mono text-sm">
          {contact.map((c) => (
            <div key={c.label} className="flex gap-3">
              <dt className="w-24 text-text-dim">{c.label}</dt>
              <dd>
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-accent hover:underline"
                  >
                    {c.value}
                  </a>
                ) : (
                  c.value
                )}
              </dd>
            </div>
          ))}
          <div className="flex gap-3">
            <dt className="w-24 text-text-dim">api docs</dt>
            <dd>
              <a
                href={`${api.baseUrl}/docs`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {api.baseUrl.replace(/^https?:\/\//, "")}/docs
              </a>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
