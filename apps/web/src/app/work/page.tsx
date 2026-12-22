import type { Metadata } from "next";
import Link from "next/link";
import {
  Diagram,
  PageHeader,
  ProjectLinks,
  ProjectResult,
  SplitSection,
  textLink,
} from "@/components/layout-blocks";
import type { ProjectDetails } from "@/lib/api";
import { getProjects, hasPage, type MainProject } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "An Okta migration of 60,000+ accounts, a live shop and a lending app: the problem, my part and the result of each one.",
};

export default async function WorkPage() {
  const { main, small } = await getProjects();

  return (
    <div className="pb-14">
      <PageHeader title="Work">
        Systems that people depend on every day. For each one: the problem, my
        part in it, and the result.
      </PageHeader>

      <div className="mt-16 flex flex-col gap-24">
        {main.map((item) => (
          <Project key={item.slug} item={item} />
        ))}
      </div>

      {small.length > 0 && (
        <div className="mt-24">
          <SplitSection heading="Also">
            <ul>
              {small.map((p) => (
                <li
                  key={p.slug}
                  className="border-t border-border py-[22px] first:border-t-0 first:pt-0 last:pb-0"
                >
                  <h3 className="text-xl font-semibold leading-[1.35] tracking-[-0.01em]">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 max-w-[64ch] text-pretty text-text-dim">
                    {p.description}
                  </p>
                  <ProjectLinks links={p.links} />
                </li>
              ))}
            </ul>
          </SplitSection>
        </div>
      )}
    </div>
  );
}

function Project({ item }: { item: MainProject }) {
  return (
    <article id={item.slug} className="scroll-mt-8">
      <h2 className="text-[clamp(30px,3.6vw,42px)] font-semibold leading-[1.1] tracking-[-0.035em]">
        {item.title}
      </h2>
      <p className="mt-4 max-w-[64ch] text-pretty text-[19px] leading-[1.55] text-text-dim">
        {item.description}
      </p>
      <ProjectLinks links={item.links}>
        {hasPage(item) && (
          <Link
            href={`/work/${item.slug}`}
            className={`inline-flex min-h-11 items-center ${textLink}`}
          >
            Read more<span className="sr-only"> about {item.title}</span>
          </Link>
        )}
      </ProjectLinks>
      {hasPage(item) && <Overview details={item.details} />}
    </article>
  );
}

function Overview({ details }: { details: ProjectDetails }) {
  return (
    <div className="mt-6 grid items-center gap-x-12 gap-y-8 md:grid-cols-2">
      {details.diagram && (
        <div className="flex justify-center rounded-md bg-surface p-[clamp(18px,3vw,36px)]">
          <Diagram {...details.diagram} />
        </div>
      )}
      <div>
        <ProjectResult stat={details.stat} result={details.result} />
        <p className="mt-4 text-text-dim">
          {details.role}, at {details.company}
        </p>
        <p className="text-text-dim">{details.builtWith}</p>
      </div>
    </div>
  );
}
