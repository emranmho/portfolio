import Link from "next/link";
import { Button } from "@/components/Button";
import {
  ArrowIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import { profile } from "@/lib/profile";

const contacts = [
  {
    label: "Email",
    text: profile.email,
    href: `mailto:${profile.email}`,
    Icon: MailIcon,
  },
  {
    label: "LinkedIn",
    text: "linkedin.com/in/emranmho",
    href: profile.linkedin,
    Icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    text: "github.com/emranmho",
    href: profile.github,
    Icon: GitHubIcon,
  },
];

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#writing", label: "Writing" },
  { href: "/notes/how-this-portfolio-works", label: "How this site is built" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-text text-white">
      <div className="mx-auto max-w-[1160px] px-6 pb-7 pt-[88px]">
        <div className="flex flex-wrap gap-x-[72px] gap-y-12">
          <div className="min-w-0 flex-[1.15_1_420px] max-sm:basis-full">
            <h2 className="text-[clamp(38px,4.6vw,58px)] font-semibold leading-[1.06] tracking-[-0.04em]">
              Get in touch
            </h2>
            <p className="mt-[18px] max-w-[42ch] text-[19px] leading-[1.55] text-[#c4c6ca]">
              I am open to remote roles in software engineering, .NET backend
              and site reliability.
            </p>
            {profile.resumeHref && (
              <div className="mt-[30px]">
                <Button href={profile.resumeHref} aria-label="Download resume">
                  Resume
                  <DownloadIcon />
                </Button>
              </div>
            )}
          </div>
          <ul className="min-w-0 flex-[1_1_340px] border-b border-[#3b3d42] max-sm:basis-full">
            {contacts.map(({ label, text, href, Icon }) => (
              <li key={label} className="border-t border-[#3b3d42]">
                <a href={href} className="group flex items-center gap-[18px] py-5">
                  <Icon className="size-[22px]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[19px] font-semibold leading-[1.35]">
                      {label}
                    </span>
                    <span className="block text-base leading-[1.4] text-[#c4c6ca] [overflow-wrap:anywhere] group-hover:underline">
                      {text}
                    </span>
                  </span>
                  <ArrowIcon />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-[72px] flex flex-wrap items-center justify-between gap-x-8 gap-y-1 text-[15px]">
          <span className="text-[#c4c6ca]">
            © {new Date().getFullYear()} {profile.name}, Dhaka
          </span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex min-h-11 items-center hover:underline"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
