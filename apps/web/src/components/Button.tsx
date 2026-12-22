import Link from "next/link";

type Variant = "solid" | "ghost";

const styles: Record<Variant, string> = {
  solid: "bg-accent text-white hover:bg-accent-hover",
  ghost: "border border-control text-text hover:border-text",
};

const base =
  "inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded px-[22px] font-semibold transition-colors disabled:cursor-default disabled:opacity-60";

export function Button({
  href,
  variant = "solid",
  download,
  children,
  ...rest
}: {
  href?: string;
  variant?: Variant;
  /** Save the linked file instead of opening it. */
  download?: boolean;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const className = `${base} ${styles[variant]}`;
  if (href) {
    const label = rest["aria-label"];
    // In-app routes client-navigate; mailto, files and other sites don't.
    if (/^\/(?!.*\.\w+$)/.test(href)) {
      return (
        <Link href={href} aria-label={label} className={className}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} download={download} aria-label={label} className={className}>
        {children}
      </a>
    );
  }
  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}
