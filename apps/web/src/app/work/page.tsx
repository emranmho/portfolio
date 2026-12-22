import type { Metadata } from "next";
import {
  Diagram,
  Facts,
  PageHeader,
  Points,
  SplitSection,
  textLink,
} from "@/components/layout-blocks";
import { otherWork, work, type Work } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Work",
  description:
    "An Okta migration of 60,000+ accounts, a live shop and a lending app: the problem, my part and how each one works.",
};

export default function WorkPage() {
  return (
    <div className="pb-14">
      <PageHeader title="Work">
        Systems that people depend on every day. For each one: the problem, my
        part in it, and how it works.
      </PageHeader>

      <div className="mt-16 flex flex-col gap-24">
        {work.map((item) => (
          <Project key={item.slug} item={item} />
        ))}
      </div>

      <div className="mt-24">
        <SplitSection heading="Also">
          <ul>
            {otherWork.map((o) => (
              <li
                key={o.title}
                className="border-t border-border py-[22px] first:border-t-0 first:pt-0 last:pb-0"
              >
                <h3 className="text-xl font-semibold leading-[1.35] tracking-[-0.01em]">
                  {o.title}
                </h3>
                <p className="mt-1.5 max-w-[64ch] text-pretty text-text-dim">{o.text}</p>
                {o.href && (
                  <a
                    href={o.href}
                    className={`mt-1 inline-flex min-h-11 items-center ${textLink}`}
                  >
                    {o.title} on GitHub
                  </a>
                )}
              </li>
            ))}
          </ul>
        </SplitSection>
      </div>
    </div>
  );
}

function Project({ item }: { item: Work }) {
  return (
    <article id={item.slug} className="scroll-mt-8">
      <h2 className="text-[clamp(30px,3.6vw,42px)] font-semibold leading-[1.1] tracking-[-0.035em]">
        {item.title}
      </h2>
      <p className="mt-4 max-w-[64ch] text-pretty text-[19px] leading-[1.55] text-text-dim">
        {item.description}
      </p>
      {item.live && (
        <a
          href={item.live.href}
          className={`mt-2 inline-flex min-h-11 items-center ${textLink}`}
        >
          {item.live.label}
        </a>
      )}

      <Facts
        className="mt-8"
        items={[
          { label: "Company", value: item.company },
          { label: "My role", value: item.role },
          { label: "Built with", value: item.builtWith },
        ]}
      />

      <div className="mt-4 grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
        <div className="rounded-md bg-surface p-[clamp(18px,3vw,36px)]">
          <div className="flex justify-center">
            <Diagram {...item.diagram} />
          </div>
          <div className="mx-auto mt-8 max-w-[400px]">
            {item.stat && (
              <div
                className={`mb-2 font-semibold leading-none tracking-[-0.04em] text-accent ${
                  item.stat.size === "large"
                    ? "text-[clamp(52px,6vw,72px)]"
                    : "text-[44px]"
                }`}
              >
                {item.stat.value}
              </div>
            )}
            <p className="font-semibold">{item.result}</p>
          </div>
        </div>
        <Points items={item.details} />
      </div>
    </article>
  );
}
