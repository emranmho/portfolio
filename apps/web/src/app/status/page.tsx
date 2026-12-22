import type { Metadata } from "next";
import Link from "next/link";
import { api } from "@/lib/api";
import { PageHeader, textLink } from "@/components/layout-blocks";
import { StatusClient } from "./status-client";

export const metadata: Metadata = {
  title: "Status",
  description:
    "Real observability: uptime, latency percentiles, error rate, per-endpoint breakdown, and deploy history — measured by the API's own middleware.",
};

export default async function StatusPage() {
  // Server-rendered first paint (ISR 30s); the client refreshes from the
  // browser every 30s after hydration.
  const initial = await api.metrics();

  return (
    <div className="pb-24">
      <PageHeader title="Status">
        How the API behind this site is performing. It measures itself, so
        errors and slow responses show up here too.
      </PageHeader>
      <p className="mt-4">
        <Link href="/playground" className={`inline-flex min-h-11 items-center ${textLink}`}>
          Try the API
        </Link>
      </p>
      <StatusClient initial={initial} />
    </div>
  );
}
