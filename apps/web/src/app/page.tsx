import Link from "next/link";
import { Button } from "@/components/Button";
import {
  ArrowIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import {
  TIMELINE_START,
  jobs,
  profile,
  work,
  writing,
  type DiagramBox,
  type Job,
  type Work,
} from "@/lib/profile";

export default function HomePage() {
  return (
    <>
      <Intro />
      <Experience />
      <SelectedWork />
      <Writing />
    </>
  );
}

const iconLink =
  "inline-flex size-12 items-center justify-center rounded border border-control transition-colors hover:border-text";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[32px] font-semibold leading-[1.15] tracking-[-0.025em]">
      {children}
    </h2>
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
            <Button href={profile.resumeHref} aria-label="Download resume">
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
}: DiagramBox) {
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
      <SectionTitle>Experience</SectionTitle>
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

function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-6 pb-24">
      <SectionTitle>Selected work: three problems I solved</SectionTitle>
      <div className="mt-7 flex flex-col gap-5">
        {work.map((item) => (
          <WorkCard key={item.title} item={item} />
        ))}
      </div>
      <p className="mt-6 text-text-dim">
        Also: StockLine, an inventory system whose modernization I led in a
        two-person team.
      </p>
    </section>
  );
}

function WorkCard({ item }: { item: Work }) {
  return (
    <article className="flex flex-wrap overflow-hidden rounded-md border border-border">
      <div className="min-w-0 flex-[1.35_1_420px] px-[clamp(20px,3vw,36px)] py-9 max-sm:basis-full">
        <div className="text-text-dim">{item.company}</div>
        <h3 className="mt-0.5 text-[26px] font-semibold leading-tight tracking-[-0.02em]">
          {item.title}
        </h3>
        <p className="mt-3.5 text-text-dim">{item.description}</p>
        {item.stat && (
          <div
            className={`mt-[22px] font-semibold leading-none tracking-[-0.04em] text-accent ${
              item.stat.size === "large"
                ? "text-[clamp(52px,6vw,72px)]"
                : "text-[44px]"
            }`}
          >
            {item.stat.value}
          </div>
        )}
        <p className={`font-semibold ${item.stat ? "mt-2" : "mt-[22px]"}`}>
          {item.result}
        </p>
        {item.link && (
          <a
            href={item.link.href}
            className="mt-2.5 inline-flex min-h-11 items-center font-semibold text-accent underline decoration-1 underline-offset-4 hover:text-accent-hover"
          >
            {item.link.label}
          </a>
        )}
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] items-center justify-center bg-surface px-[clamp(18px,3vw,36px)] py-8 max-sm:basis-full">
        <Diagram {...item.diagram} />
      </div>
    </article>
  );
}

function Diagram({ label, rows }: Work["diagram"]) {
  return (
    <div role="img" aria-label={label} className="flex w-full max-w-[400px] flex-col gap-2">
      {rows.map((row, i) => (
        <div key={i} className="contents">
          {i > 0 && <ArrowIcon className="my-1 rotate-90 self-center" />}
          <div className="flex gap-2.5">
            {row.map((box, j) => (
              <div
                key={j}
                className={`min-w-0 flex-1 rounded border px-2.5 py-4 text-center ${
                  box.highlight
                    ? "border-accent bg-accent text-white"
                    : "border-[#b9bbbf] bg-bg"
                }`}
              >
                <div className="text-[19px] font-semibold leading-[1.3] tracking-[-0.01em]">
                  {box.title}
                </div>
                <div
                  className={`mt-0.5 text-base leading-[1.35] ${
                    box.highlight ? "" : "text-text-dim"
                  }`}
                >
                  {box.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Writing() {
  return (
    <section id="writing" className="scroll-mt-6 pb-20">
      <SectionTitle>Writing</SectionTitle>
      <div className="mt-6">
        {writing.map((note) => (
          <article
            key={note.href}
            className="flex flex-wrap items-baseline gap-x-12 gap-y-1.5 border-t border-border py-[22px]"
          >
            <h3 className="min-w-0 flex-[1_1_400px] text-xl font-semibold leading-[1.35] max-sm:basis-full">
              <Link
                href={note.href}
                className="underline decoration-1 underline-offset-4 hover:text-accent"
              >
                {note.title}
              </Link>
            </h3>
            <p className="min-w-0 flex-[1.3_1_320px] text-text-dim max-sm:basis-full">
              {note.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
