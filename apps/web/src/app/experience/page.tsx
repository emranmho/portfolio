import type { Metadata } from "next";
import { PageHeader } from "@/components/layout-blocks";
import { jobs, type Job } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Four years of building and running production .NET systems, at ReliSource, SoftRitual, BizzNTek and Apurba Global.",
};

export default function ExperiencePage() {
  return (
    <div className="pb-24">
      <PageHeader title="Experience">
        Over four years of building .NET systems and keeping them running.
      </PageHeader>

      <ol className="mt-16">
        {jobs.map((job) => (
          <TimelineEntry key={job.company} job={job} />
        ))}
      </ol>
    </div>
  );
}

/** Dates on the left of the line, the job on the right; one column on phones. */
function TimelineEntry({ job }: { job: Job }) {
  const current = job.end === null;
  return (
    <li className="group relative pb-16 pl-9 last:pb-0 md:pl-[272px]">
      {/* The line joins this dot to the next, so the last job has none. */}
      <span
        aria-hidden
        className="absolute -bottom-2 left-[7px] top-2 w-0.5 bg-border group-last:hidden md:left-[231px]"
      />
      <span
        aria-hidden
        className={`absolute left-0 top-1.5 size-4 rounded-full border-2 md:left-56 ${
          current ? "border-accent bg-accent" : "border-control bg-bg"
        }`}
      />

      <div className="mb-3 md:absolute md:left-0 md:top-0 md:mb-0 md:w-[200px]">
        <p className={`font-semibold ${current ? "text-accent" : ""}`}>{job.dates}</p>
        <p className="text-[15px] text-text-dim">{job.location}</p>
      </div>

      <h2 className="text-[30px] font-semibold leading-[1.2] tracking-[-0.025em] md:-mt-1">
        {job.company}
      </h2>
      <p className="mt-1">{job.role.replace(", part-time", "")}</p>
      <p className="mt-3 max-w-[60ch] text-pretty text-xl leading-[1.5] text-text-dim">
        {job.summary}
      </p>

      <ul className="mt-7 grid gap-x-12 gap-y-6 lg:grid-cols-2">
        {job.details.map((point) => (
          <li key={point.title}>
            <h3 className="font-semibold">{point.title}</h3>
            <p className="mt-0.5 max-w-[60ch] text-pretty text-text-dim">{point.text}</p>
          </li>
        ))}
      </ul>
    </li>
  );
}
