import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pb-32 pt-16">
      <h1 className="text-[40px] font-semibold leading-[1.1] tracking-[-0.035em]">
        Page not found
      </h1>
      <p className="mt-4 text-text-dim">
        This page doesn&apos;t exist, or it has moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-11 items-center font-semibold text-accent underline decoration-1 underline-offset-4 hover:text-accent-hover"
      >
        Go to the home page
      </Link>
    </div>
  );
}
