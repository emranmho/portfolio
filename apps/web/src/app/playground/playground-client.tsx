"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PUBLIC_API_BASE_URL } from "@/lib/api";
import { JsonViewer } from "@/components/JsonViewer";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { CopyButton } from "@/components/CopyButton";

interface Endpoint {
  method: "GET" | "POST";
  path: string;
  note: string;
}

// The public contract, minus /docs (a page, not JSON).
const ENDPOINTS: Endpoint[] = [
  { method: "GET", path: "/api/health", note: "Is the API running, and which version?" },
  { method: "GET", path: "/api/whoami", note: "A short profile" },
  { method: "GET", path: "/api/resume", note: "My resume as data" },
  { method: "GET", path: "/api/projects", note: "All projects" },
  { method: "GET", path: "/api/v2/projects", note: "Version 2, with pages" },
  { method: "GET", path: "/api/articles", note: "All articles, newest first" },
  { method: "GET", path: "/api/articles/hello-world", note: "One article" },
  { method: "GET", path: "/api/search?q=sqlite", note: "Search for “sqlite”" },
  { method: "GET", path: "/api/metrics", note: "Live performance numbers" },
  { method: "POST", path: "/api/auth/token", note: "Get a demo token, valid for 15 minutes" },
  { method: "GET", path: "/api/secret", note: "Refuses you without a token" },
];

const SECRET = ENDPOINTS.find((e) => e.path === "/api/secret")!;
const WHOAMI = ENDPOINTS.find((e) => e.path === "/api/whoami")!;
const AUTH_TOKEN = ENDPOINTS.find((e) => e.path === "/api/auth/token")!;

interface RunResult {
  endpoint: Endpoint;
  status: number;
  ms: number;
  body: unknown;
  rateLimit: { limit: string | null; window: string | null; retryAfter: string | null };
  sentToken: boolean;
}

interface DemoToken {
  raw: string;
  claims: Record<string, unknown>;
  expiresAtUtc: string;
}

function decodeJwtPayload(token: string): Record<string, unknown> {
  try {
    const payload = token.split(".")[1];
    const b64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(b64)) as Record<string, unknown>;
  } catch {
    return {};
  }
}

function curlFor(endpoint: Endpoint, token: string | null): string {
  const parts = ["curl -i"];
  if (endpoint.method === "POST") parts.push("-X POST");
  if (token && endpoint.path === "/api/secret")
    parts.push(`-H "Authorization: Bearer ${token}"`);
  parts.push(`${PUBLIC_API_BASE_URL}${endpoint.path}`);
  return parts.join(" ");
}

function statusTone(status: number): "accent" | "warn" | "err" {
  if (status < 400) return "accent";
  if (status === 429) return "warn";
  return "err";
}

/** Status 0 means the request never got an answer. */
function unreachable(endpoint: Endpoint): RunResult {
  return {
    endpoint,
    status: 0,
    ms: 0,
    body: null,
    rateLimit: { limit: null, window: null, retryAfter: null },
    sentToken: false,
  };
}

const panelTitle = "text-xl font-semibold leading-[1.35] tracking-[-0.01em]";

export function PlaygroundClient() {
  const [selected, setSelected] = useState<Endpoint>(ENDPOINTS[0]);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [token, setToken] = useState<DemoToken | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [tripReport, setTripReport] = useState<string | null>(null);
  const [tripping, setTripping] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // On phones the response sits away from the demo buttons; bring it into view.
  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ block: "nearest" });
  }, [result]);

  // Expiry countdown for the demo token.
  useEffect(() => {
    if (!token) return;
    const tick = () => {
      const left = Math.floor(
        (new Date(token.expiresAtUtc).getTime() - Date.now()) / 1000,
      );
      setSecondsLeft(left);
      if (left <= 0) setToken(null);
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [token]);

  const curl = useMemo(
    () => curlFor(selected, token?.raw ?? null),
    [selected, token],
  );

  async function run(endpoint: Endpoint): Promise<RunResult> {
    const headers: Record<string, string> = {};
    if (token && endpoint.path === "/api/secret")
      headers.Authorization = `Bearer ${token.raw}`;

    const started = performance.now();
    const res = await fetch(`${PUBLIC_API_BASE_URL}${endpoint.path}`, {
      method: endpoint.method,
      headers,
    });
    const ms = Math.round(performance.now() - started);

    let body: unknown;
    const text = await res.text();
    try {
      body = JSON.parse(text);
    } catch {
      body = text;
    }

    return {
      endpoint,
      status: res.status,
      ms,
      body,
      rateLimit: {
        limit: res.headers.get("X-RateLimit-Limit"),
        window: res.headers.get("X-RateLimit-Window"),
        retryAfter: res.headers.get("Retry-After"),
      },
      sentToken: "Authorization" in headers,
    };
  }

  async function handleRun(endpoint: Endpoint) {
    setSelected(endpoint);
    setRunning(true);
    try {
      const r = await run(endpoint);
      setResult(r);
      // Issuing a token via the picker also arms the auth demo.
      if (
        endpoint.path === "/api/auth/token" &&
        r.status === 200 &&
        typeof r.body === "object" &&
        r.body !== null
      ) {
        const b = r.body as { token?: string; expiresAtUtc?: string };
        if (b.token && b.expiresAtUtc) {
          setToken({
            raw: b.token,
            claims: decodeJwtPayload(b.token),
            expiresAtUtc: b.expiresAtUtc,
          });
        }
      }
    } catch {
      setResult(unreachable(endpoint));
    } finally {
      setRunning(false);
    }
  }

  // Deliberately exhaust the fixed-window limiter and show the 429.
  async function tripLimiter() {
    setSelected(WHOAMI);
    setTripping(true);
    setTripReport(null);
    const max = 30;
    for (let i = 1; i <= max; i++) {
      try {
        const r = await run(WHOAMI);
        if (r.status === 429) {
          setResult(r);
          setTripReport(
            `Request ${i} was refused with a 429, so the limit works. You can send more in ${r.rateLimit.retryAfter ?? "a few"} seconds.`,
          );
          setTripping(false);
          return;
        }
      } catch {
        setResult(unreachable(WHOAMI));
        setTripping(false);
        return;
      }
    }
    setTripReport(
      `${max} requests went through without reaching the limit. The count may have just reset, so try again.`,
    );
    setTripping(false);
  }

  return (
    <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-[380px_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
      <section className="min-w-0">
        <h2 className={panelTitle}>1. Choose a request</h2>
        <ul className="mt-4 overflow-hidden rounded-md border border-border">
          {ENDPOINTS.map((e) => {
            const active = selected.path === e.path && selected.method === e.method;
            return (
              <li
                key={`${e.method} ${e.path}`}
                className="border-b border-border last:border-b-0"
              >
                <button
                  aria-pressed={active}
                  onClick={() => {
                    setSelected(e);
                    setResult(null);
                  }}
                  className={`block w-full cursor-pointer px-4 py-2.5 text-left transition-colors ${
                    active ? "bg-accent text-white" : "hover:bg-surface"
                  }`}
                >
                  <span className="block text-base font-semibold leading-[1.4]">
                    {e.note}
                  </span>
                  <span
                    className={`block break-all font-mono text-sm ${
                      active ? "" : "text-text-dim"
                    }`}
                  >
                    {e.method} {e.path}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <h2 className={panelTitle}>2. Send it</h2>
        <div className="mt-4 rounded-md bg-surface p-5">
          <code className="block break-words font-mono text-sm leading-relaxed">
            {curl}
          </code>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button onClick={() => handleRun(selected)} disabled={running}>
              {running ? "Sending…" : "Send request"}
            </Button>
            <CopyButton text={curl} label="Copy command" />
          </div>
        </div>

        <div ref={resultRef} className="scroll-my-6 pt-10">
          <h2 className={panelTitle}>3. Read the response</h2>
          <div aria-live="polite" className="mt-4">
            {!result && (
              <p className="rounded-md border border-border p-5 text-text-dim">
                The answer from the API will appear here, with how long it took.
              </p>
            )}
            {result?.status === 0 && <Unreachable />}
            {result && result.status !== 0 && <Response result={result} />}
          </div>
        </div>
      </section>

      <section className="min-w-0 lg:col-start-1 lg:row-start-2">
        <h2 className={panelTitle}>Two things to try</h2>

        <div className="mt-4 border-t border-border py-[22px]">
          <h3 className="font-semibold">Get past a locked door</h3>
          <p className="mt-1 text-pretty text-text-dim">
            One address refuses everyone without a token. Try it, get a token,
            then try again.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              variant="ghost"
              onClick={() => handleRun(SECRET)}
              disabled={running}
            >
              {token ? "Try with the token" : "Try without a token"}
            </Button>
            <Button
              variant="ghost"
              onClick={() => handleRun(AUTH_TOKEN)}
              disabled={running}
            >
              {token ? "Get a new token" : "Get a token"}
            </Button>
          </div>
          {token && secondsLeft !== null && (
            <div className="mt-4 rounded-md bg-surface p-4 text-[15px]">
              <p>
                <span className="font-semibold">You have a token.</span> It
                expires in {Math.floor(secondsLeft / 60)}m {secondsLeft % 60}s
                and says:
              </p>
              <pre className="mt-2 overflow-x-auto font-mono text-[13px] leading-relaxed text-text-dim">
                {JSON.stringify(token.claims, null, 2)}
              </pre>
            </div>
          )}
        </div>

        <div className="border-t border-border py-[22px]">
          <h3 className="font-semibold">Send too many requests</h3>
          <p className="mt-1 text-pretty text-text-dim">
            The API limits how many requests each visitor can send. This sends
            up to 30 quickly, until one is refused.
          </p>
          <div className="mt-4">
            <Button variant="ghost" onClick={tripLimiter} disabled={tripping || running}>
              {tripping ? "Sending…" : "Reach the limit"}
            </Button>
          </div>
          {tripReport && (
            <p aria-live="polite" className="mt-3 text-pretty font-semibold">
              {tripReport}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

function Unreachable() {
  return (
    <div className="rounded-md border border-border p-5">
      <p className="font-semibold">The API isn&apos;t answering right now</p>
      <p className="mt-1 text-pretty text-text-dim">
        It may be restarting, or your connection may have dropped. Please try
        again in a minute. The rest of this site works without it.
      </p>
    </div>
  );
}

function Response({ result }: { result: RunResult }) {
  const { limit, window: limitWindow, retryAfter } = result.rateLimit;
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[15px] text-text-dim">
        <Badge tone={statusTone(result.status)}>{result.status}</Badge>
        <span>{result.ms} ms</span>
        {result.sentToken && <span>Token sent</span>}
        {limit && (
          <span>
            Limit: {limit} requests{limitWindow && ` per ${limitWindow}`}
          </span>
        )}
        {retryAfter && <span className="text-warn">Try again in {retryAfter}s</span>}
      </div>
      {result.endpoint.path === "/api/secret" && result.status === 401 && (
        <p className="mb-3 text-pretty">
          Refused, which is right: you have no token yet. Choose{" "}
          <span className="font-semibold">Get a token</span>, then try again.
        </p>
      )}
      {typeof result.body === "string" ? (
        <pre className="overflow-x-auto rounded-md bg-surface p-4 font-mono text-sm">
          {result.body || "(empty response)"}
        </pre>
      ) : (
        <JsonViewer data={result.body as never} />
      )}
    </>
  );
}
