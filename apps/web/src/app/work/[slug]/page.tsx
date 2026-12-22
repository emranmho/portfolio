import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Diagram,
  Facts,
  PageHeader,
  Points,
  ProjectLinks,
  ProjectResult,
  SplitSection,
  textLink,
} from "@/components/layout-blocks";
import { splitAtHeadings } from "@/lib/html-sections";
import { getProjects, hasPage } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

async function getPages() {
  return (await getProjects()).main.filter(hasPage);
}

// Projects added to the API later get their page on the first visit.
export async function generateStaticParams() {
  return (await getPages()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getPages()).find((p) => p.slug === slug);
  if (!project) notFound();
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const pages = await getPages();
  const project = pages.find((p) => p.slug === slug);
  if (!project) notFound();

  const { details } = project;
  const others = pages.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="pb-14">
      <Link
        href="/work"
        className={`mt-6 inline-flex min-h-11 items-center ${textLink}`}
      >
        Back to all work
      </Link>
      <div className="-mt-5">
        <PageHeader title={project.title}>{project.description}</PageHeader>
      </div>
      <ProjectLinks links={project.links} />

      <Facts
        className="mt-9"
        items={[
          { label: "Company", value: details.company },
          { label: "My role", value: details.role },
          { label: "Built with", value: details.builtWith },
        ]}
      />

      <div className="mb-16 mt-4 grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
        <div className="rounded-md bg-surface p-[clamp(18px,3vw,36px)]">
          {details.diagram && (
            <div className="mb-8 flex justify-center">
              <Diagram {...details.diagram} />
            </div>
          )}
          <div className="mx-auto max-w-[400px]">
            <ProjectResult stat={details.stat} result={details.result} />
          </div>
        </div>
        <Points items={details.points} />
      </div>

      {splitAtHeadings(project.html).map((s, i) => (
        <SplitSection
          key={s.id ?? i}
          id={s.id}
          heading={
            s.heading && <span dangerouslySetInnerHTML={{ __html: s.heading }} />
          }
        >
          <div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} />
        </SplitSection>
      ))}

      {others.length > 0 && (
        <SplitSection heading="More work">
          <ul>
            {others.map((p) => (
              <li
                key={p.slug}
                className="border-t border-border py-[22px] first:border-t-0 first:pt-0 last:pb-0"
              >
                <Link href={`/work/${p.slug}`} className={`text-xl ${textLink}`}>
                  {p.title}
                </Link>
                <p className="mt-1.5 max-w-[64ch] text-pretty text-text-dim">
                  {p.description}
                </p>
              </li>
            ))}
          </ul>
        </SplitSection>
      )}
    </article>
  );
}
