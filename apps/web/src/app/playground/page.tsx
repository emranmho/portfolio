import type { Metadata } from "next";
import Link from "next/link";
import { PlaygroundClient } from "./playground-client";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Operate the API from the browser: live responses, real rate-limit headers, and a three-click JWT demo.",
};

export default function PlaygroundPage() {
  return (
    <div className="pb-24 pt-8">
      <header className="max-w-2xl">
        <Link
          href="/writing/how-this-portfolio-works"
          className="text-text-dim hover:text-accent"
        >
          ← How this site is built
        </Link>
        <h1 className="mt-2 text-[40px] font-semibold leading-[1.1] tracking-[-0.035em]">Playground</h1>
        <p className="mt-3 leading-relaxed text-text-dim">
          Every request below hits the real production API from your browser —
          same rate limiter, same JWT validation, same metrics middleware that
          feeds <span className="font-mono">/status</span>. Nothing is mocked.
        </p>
      </header>
      <PlaygroundClient />
    </div>
  );
}
