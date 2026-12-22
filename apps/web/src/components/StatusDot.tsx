"use client";

import { useEffect, useState } from "react";
import { PUBLIC_API_BASE_URL } from "@/lib/api";

const REFRESH_MS = 60_000;
const TIMEOUT_MS = 8_000;

const STATES = {
  checking: { color: "bg-control", text: "checking the API" },
  up: { color: "bg-ok", text: "the API is up" },
  down: { color: "bg-err", text: "the API is not answering" },
};

/** Live dot for the API: pulsing green when up, still red when down. */
export function StatusDot() {
  const [state, setState] = useState<keyof typeof STATES>("checking");

  useEffect(() => {
    let cancelled = false;
    async function check() {
      if (document.hidden) return;
      let up = false;
      try {
        // The health endpoint doesn't count towards metrics or rate limits.
        const res = await fetch(`${PUBLIC_API_BASE_URL}/api/health`, {
          cache: "no-store",
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        up = res.ok;
      } catch {
        // Unreachable or too slow: shown as down.
      }
      if (!cancelled) setState(up ? "up" : "down");
    }
    check();
    const timer = setInterval(check, REFRESH_MS);
    document.addEventListener("visibilitychange", check);
    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  const { color, text } = STATES[state];
  return (
    <>
      <span aria-hidden title={text} className="relative mr-2 inline-flex size-2 max-sm:mr-1.5">
        {state === "up" && (
          <span
            className={`absolute inset-0 animate-ping rounded-full motion-reduce:hidden ${color}`}
          />
        )}
        <span className={`relative size-2 rounded-full ${color}`} />
      </span>
      <span className="sr-only">API status: {text}. </span>
    </>
  );
}
