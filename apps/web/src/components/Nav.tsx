"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/experience", label: "Experience" },
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-x-8 px-6 py-[18px]">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center font-semibold hover:text-accent"
      >
        Emran
      </Link>
      <nav aria-label="Main" className="flex flex-wrap gap-x-[22px]">
        {links.map((l) => {
          const current = pathname === l.href || pathname.startsWith(`${l.href}/`);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={current ? "page" : undefined}
              className="inline-flex min-h-11 items-center decoration-2 underline-offset-8 hover:text-accent aria-[current]:text-accent aria-[current]:underline"
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
