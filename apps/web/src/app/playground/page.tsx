import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, textLink } from "@/components/layout-blocks";
import { PlaygroundClient } from "./playground-client";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Send real requests to the API behind this site: live responses, a sign-in token demo and a working rate limit.",
};

export default function PlaygroundPage() {
  return (
    <div className="pb-24">
      <PageHeader title="Playground">
        Send real requests to the API behind this site and see exactly what comes back. Nothing here is simulated.
      </PageHeader>
      <p className="mt-4">
        <Link href="/status" className={`inline-flex min-h-11 items-center ${textLink}`}>
          See live status
        </Link>
      </p>
      <PlaygroundClient />
    </div>
  );
}
