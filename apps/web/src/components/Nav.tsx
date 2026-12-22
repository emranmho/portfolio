import Link from "next/link";

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-x-8 px-6 py-[18px]">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center font-semibold hover:text-accent"
      >
        Emran
      </Link>
      <nav aria-label="Main" className="flex flex-wrap gap-x-[22px]">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="inline-flex min-h-11 items-center hover:text-accent"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
