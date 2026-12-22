import type { Metadata } from "next";
import {
  Facts,
  PageHeader,
  Points,
  SplitSection,
} from "@/components/layout-blocks";
import { education, jobs, skills } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Four years of building and running production .NET systems, at ReliSource, SoftRitual, BizzNTek and Apurba Global.",
};

export default function ExperiencePage() {
  return (
    <div className="pb-14">
      <PageHeader title="Experience">
        Over four years of building .NET systems and keeping them running. Here
        is what I did at each company, and what changed because of it.
      </PageHeader>

      <div className="mt-14">
        {jobs.map((job) => (
          <SplitSection
            key={job.company}
            heading={job.company}
            aside={
              <div className="mt-2">
                <p>{job.role.replace(", part-time", "")}</p>
                <p className="text-[15px] text-text-dim">{job.dates}</p>
                <p className="text-[15px] text-text-dim">{job.location}</p>
              </div>
            }
          >
            <Points items={job.details} />
          </SplitSection>
        ))}

        <SplitSection heading="Skills">
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.label}>
                <dt className="font-semibold">{s.label}</dt>
                <dd className="mt-0.5 text-pretty text-text-dim">{s.value}</dd>
              </div>
            ))}
          </dl>
        </SplitSection>

        <SplitSection heading="Education">
          <Facts
            className="[&>div]:border-t-0 [&>div]:pt-0"
            items={[
              {
                label: "Degree",
                value: (
                  <>
                    {education.degree}
                    <span className="block font-normal text-text-dim">
                      {education.school}
                    </span>
                    <span className="block font-normal text-text-dim">
                      {education.detail}
                    </span>
                  </>
                ),
              },
              {
                label: "Certificate",
                value: (
                  <>
                    {education.certificate}
                    <span className="block font-normal text-text-dim">
                      {education.certificateDetail}
                    </span>
                  </>
                ),
              },
            ]}
          />
        </SplitSection>
      </div>
    </div>
  );
}
