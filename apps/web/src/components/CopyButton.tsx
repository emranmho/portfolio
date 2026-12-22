"use client";

import { useRef, useState } from "react";

// Copies the playground's curl commands.
export function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable (http, permissions) — nothing to do.
    }
  }

  return (
    <button
      onClick={copy}
      aria-label={`Copy: ${text}`}
      className="min-h-12 cursor-pointer rounded border border-control px-[22px] font-semibold transition-colors hover:border-text"
    >
      {copied ? "Copied" : label}
    </button>
  );
}
