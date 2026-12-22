import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import type { Diagram as DiagramSpec, ProjectDetails } from "@/lib/api";
import type { ProjectLink } from "@/lib/projects";

export const textLink =
  "font-semibold text-accent underline decoration-1 underline-offset-4 hover:text-accent-hover";

/** Large title and lead paragraph at the top of an inner page. */
export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="pt-10">
      <h1 className="max-w-[15em] text-balance text-[clamp(36px,5.2vw,64px)] font-semibold leading-[1.05] tracking-[-0.04em]">
        {title}
      </h1>
      {children && (
        <p className="mt-[22px] max-w-[58ch] text-pretty text-xl leading-[1.55] text-text-dim">
          {children}
        </p>
      )}
    </header>
  );
}

/** Row of short labelled facts, each under a rule. */
export function Facts({
  items,
  className = "",
}: {
  items: { label: string; value: React.ReactNode }[];
  className?: string;
}) {
  return (
    <dl className={`flex flex-wrap gap-x-8 ${className}`}>
      {items.map(({ label, value }) => (
        <div key={label} className="min-w-0 flex-[1_1_200px] border-t border-border py-4">
          <dt className="text-[15px] text-text-dim">{label}</dt>
          <dd className="mt-0.5 font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Heading on the left, content on the right; stacks on small screens. */
export function SplitSection({
  id,
  heading,
  aside,
  children,
}: {
  id?: string;
  heading?: React.ReactNode;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-4 gap-x-12 gap-y-4 border-t border-border py-11 md:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]"
    >
      <div className={heading || aside ? "" : "max-md:hidden"}>
        {heading && (
          <h2 className="text-[30px] font-semibold leading-[1.2] tracking-[-0.025em]">
            {heading}
          </h2>
        )}
        {aside}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Titled points separated by rules. */
export function Points({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.title}
          className="border-t border-border py-[22px] first:border-t-0 first:pt-0 last:pb-0"
        >
          <h3 className="text-xl font-semibold leading-[1.35] tracking-[-0.01em]">
            {item.title}
          </h3>
          <p className="mt-1.5 max-w-[64ch] text-pretty text-text-dim">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Rows of boxes joined by arrows, top to bottom. */
export function Diagram({ label, rows }: DiagramSpec) {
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

/** Row of a project's links; children come first. */
export function ProjectLinks({
  links,
  children,
}: {
  links: ProjectLink[];
  children?: React.ReactNode;
}) {
  if (links.length === 0 && !children) return null;
  return (
    <div className="mt-1 flex flex-wrap gap-x-6">
      {children}
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`inline-flex min-h-11 items-center ${textLink}`}
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}

/** A project's main result, with its number above it when there is one. */
export function ProjectResult({
  stat,
  result,
}: Pick<ProjectDetails, "stat" | "result">) {
  return (
    <div>
      {stat && (
        <div
          className={`mb-2 font-semibold leading-none tracking-[-0.04em] text-accent ${
            stat.large ? "text-[clamp(52px,6vw,72px)]" : "text-[44px]"
          }`}
        >
          {stat.value}
        </div>
      )}
      <p className="font-semibold">{result}</p>
    </div>
  );
}
