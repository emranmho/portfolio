import Link from "next/link";
import { Button } from "@/components/Button";
import {
  ArrowIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import { Diagram, ProjectResult, textLink } from "@/components/layout-blocks";
import {
  TIMELINE_START,
  jobs,
  profile,
  type Job,
} from "@/lib/profile";
import { getProjects, hasPage, type DetailedProject } from "@/lib/projects";

export default function HomePage() {
  return (
    <>
      <Intro />
      <Experience />
      <SelectedWork />
    </>
  );
}

const iconLink =
  "inline-flex size-12 items-center justify-center rounded border border-control transition-colors hover:border-text";

function SectionTitle({
  children,
  more,
}: {
  children: React.ReactNode;
  more: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
      <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.025em]">
        {children}
      </h2>
      <Link href={more.href} className={textLink}>
        {more.label}
      </Link>
    </div>
  );
}

function Intro() {
  return (
    <section className="flex flex-wrap items-center gap-x-16 gap-y-12 pb-[88px] pt-10">
      <div className="min-w-0 flex-[1.15_1_440px] max-sm:basis-full">
        <p className="text-[clamp(22px,2.2vw,28px)] font-semibold leading-tight tracking-[-0.02em]">
          {profile.name}
        </p>
        <p className="mb-7 mt-[5px] text-[clamp(16px,1.5vw,18px)] leading-[1.4] text-text-dim">
          Software Engineer, Site Reliability ·{" "}
          <span className="inline-block">4+ years</span>
        </p>
        <h1 className="text-balance text-[clamp(36px,4.3vw,54px)] font-semibold leading-[1.07] tracking-[-0.04em]">
          I build and run production .NET systems on Azure.
        </h1>
        <p className="mt-[22px] max-w-[50ch] text-balance text-[19px] leading-[1.55] text-text-dim">
          I recently led the move of 60,000+ user accounts to Okta with zero
          data loss. I run six services at ReliSource and lead a small team at
          SoftRitual.
        </p>
        <div className="mt-[30px] flex flex-wrap gap-3">
          {profile.resumeHref && (
            <Button href={profile.resumeHref} download aria-label="Download resume">
              Resume
              <DownloadIcon />
            </Button>
          )}
          <Button
            href={`mailto:${profile.email}`}
            variant={profile.resumeHref ? "ghost" : "solid"}
            aria-label="Email me"
          >
            Email
            <MailIcon />
          </Button>
          <div className="flex gap-3">
            <a href={profile.linkedin} aria-label="LinkedIn" className={iconLink}>
              <LinkedInIcon />
            </a>
            <a href={profile.github} aria-label="GitHub" className={iconLink}>
              <GitHubIcon />
            </a>
          </div>
        </div>
        <p className="mt-[18px] text-base text-text-dim">
          Based in Dhaka, Bangladesh ·{" "}
          <span className="inline-block">Open to remote roles</span>
        </p>
      </div>
      <WorkLoop />
    </section>
  );
}

function LoopStep({
  title,
  note,
  highlight,
}: {
  title: string;
  note: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex min-h-36 w-full flex-col justify-between gap-3.5 rounded border px-4 py-[18px] ${
        highlight ? "border-accent bg-accent text-white" : "border-[#b9bbbf] bg-bg"
      }`}
    >
      <div className="text-[21px] font-semibold leading-tight tracking-[-0.02em]">
        {title}
      </div>
      <div className={`text-[15px] leading-[1.4] ${highlight ? "" : "text-text-dim"}`}>
        {note}
      </div>
    </div>
  );
}

function WorkLoop() {
  return (
    <div className="min-w-0 flex-[1_1_340px] rounded-md bg-surface p-[clamp(18px,3vw,36px)] max-sm:basis-full">
      <div
        role="img"
        aria-label="How I work, as a loop: build, release, watch, improve, then build again"
        className="grid grid-cols-[minmax(0,1fr)_24px_minmax(0,1fr)] items-center justify-items-center gap-x-2.5 gap-y-3"
      >
        <LoopStep title="Build" note=".NET, SQL Server, PostgreSQL" />
        <ArrowIcon />
        <LoopStep title="Release" note="Docker, Azure DevOps" />
        <ArrowIcon className="my-1 -rotate-90" />
        <span />
        <ArrowIcon className="my-1 rotate-90" />
        <LoopStep title="Improve" note="Faster queries, safer retries" highlight />
        <ArrowIcon className="rotate-180" />
        <LoopStep title="Watch" note="New Relic, Application Insights" />
      </div>
    </div>
  );
}

function Experience() {
  const now = new Date();
  // Months from the timeline start to the end of the current month.
  const total =
    (now.getFullYear() - TIMELINE_START.year) * 12 +
    (now.getMonth() + 1 - TIMELINE_START.month) +
    1;
  const percent = (months: number) => `${(months / total) * 100}%`;

  const years: { year: number; offset: number }[] = [];
  for (let year = TIMELINE_START.year + 1; year <= now.getFullYear(); year++) {
    const offset =
      (year - TIMELINE_START.year) * 12 + (1 - TIMELINE_START.month);
    // Skip a label that would run off the right-hand edge.
    if (offset / total < 0.92) years.push({ year, offset });
  }

  return (
    <section id="experience" className="scroll-mt-6 pb-24">
      <SectionTitle more={{ href: "/experience", label: "Full experience" }}>
        Experience
      </SectionTitle>
      <ul className="mt-6">
        {jobs.map((job) => (
          <JobRow key={job.company} job={job} total={total} percent={percent} />
        ))}
      </ul>
      <div
        aria-hidden
        className="flex flex-wrap gap-x-12 border-t border-border pt-3"
      >
        <div className="min-w-0 flex-[1.9_1_440px] max-sm:hidden" />
        <div className="relative h-6 min-w-0 flex-[1_1_260px] text-[15px] text-text-dim">
          {years.map(({ year, offset }) => (
            <span key={year} className="absolute" style={{ left: percent(offset) }}>
              {year}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function JobRow({
  job,
  total,
  percent,
}: {
  job: Job;
  total: number;
  percent: (months: number) => string;
}) {
  const end = job.end ?? total;
  return (
    <li className="flex flex-wrap items-center gap-x-12 gap-y-3.5 border-t border-border py-[22px]">
      <div className="min-w-0 flex-[1.9_1_440px] max-sm:basis-full">
        <h3 className="text-xl font-semibold leading-[1.35] tracking-[-0.01em]">
          {job.company}
        </h3>
        <div>{job.role}</div>
        <p className="mt-1 max-w-[62ch] text-pretty text-text-dim">{job.summary}</p>
        <p className="mt-1 font-semibold">{job.result}</p>
      </div>
      <div className="min-w-0 flex-[1_1_260px]">
        <div className="mb-2 text-[15px] text-text-dim">{job.dates}</div>
        <div aria-hidden className="h-2 rounded-[3px] bg-surface">
          <div
            className={`h-2 rounded-[3px] ${job === jobs[0] ? "bg-accent" : "bg-text"}`}
            style={{
              marginLeft: percent(job.start),
              width: percent(end - job.start),
            }}
          />
        </div>
      </div>
    </li>
  );
}

async function SelectedWork() {
  const { main } = await getProjects();
  // The cards need a diagram and a result, so only projects with details fit.
  const cards = main.filter(hasPage);

  return (
    <section id="work" className="scroll-mt-6 pb-24">
      <SectionTitle more={{ href: "/work", label: "All work" }}>
        Selected work: three problems I solved
      </SectionTitle>
      <div className="mt-7 flex flex-col gap-5">
        {cards.slice(0, 3).map((item) => (
          <WorkCard key={item.slug} item={item} />
        ))}
      </div>
      <p className="mt-6 text-text-dim">
        Also: StockLine, an inventory system whose modernization I led in a
        two-person team.
      </p>
    </section>
  );
}

function WorkCard({ item }: { item: DetailedProject }) {
  const { details } = item;
  return (
    <article className="flex flex-wrap overflow-hidden rounded-md border border-border">
      <div className="min-w-0 flex-[1.35_1_420px] px-[clamp(20px,3vw,36px)] py-9 max-sm:basis-full">
        <div className="text-text-dim">{details.company}</div>
        <h3 className="mt-0.5 text-[26px] font-semibold leading-tight tracking-[-0.02em]">
          {item.title}
        </h3>
        <p className="mt-3.5 text-text-dim">{item.description}</p>
        <div className="mt-[22px]">
          <ProjectResult stat={details.stat} result={details.result} />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-x-6">
          <Link
            href={`/work/${item.slug}`}
            className={`inline-flex min-h-11 items-center ${textLink}`}
          >
            How it works<span className="sr-only">: {item.title}</span>
          </Link>
          {item.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`inline-flex min-h-11 items-center ${textLink}`}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] items-center justify-center bg-surface px-[clamp(18px,3vw,36px)] py-8 max-sm:basis-full">
        {details.diagram && <Diagram {...details.diagram} />}
      </div>
    </article>
  );
}
