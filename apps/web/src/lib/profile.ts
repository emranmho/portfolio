// Home page copy. It lives in the site, not behind the API, so the page still
// renders in full when the API is down.

export const profile = {
  name: "Mohammodullah Emran",
  email: "mhoemran@gmail.com",
  linkedin: "https://www.linkedin.com/in/emranmho",
  github: "https://github.com/emranmho",
  // Set to "/resume.pdf" once a web copy (no phone number, no street address)
  // is in public/. The Resume buttons stay hidden while this is null.
  resumeHref: null as string | null,
};

export interface Job {
  company: string;
  role: string;
  dates: string;
  summary: string;
  result: string;
  /** Months since the timeline start (Nov 2022). `end: null` means present. */
  start: number;
  end: number | null;
}

export const TIMELINE_START = { year: 2022, month: 11 };

export const jobs: Job[] = [
  {
    company: "ReliSource",
    role: "Software Engineer (Site Reliability)",
    dates: "Sep 2024 – Present",
    summary: "I keep six .NET services reliable for a US-based product.",
    result:
      "Average query time cut by 40%. Deployment time cut from 45 to 30 minutes.",
    start: 22,
    end: null,
  },
  {
    company: "SoftRitual",
    role: "Co-Founder & Lead Engineer, part-time",
    dates: "Dec 2025 – Present",
    summary: "I lead a three-person team that builds and runs its own products.",
    result: "Two live products, including a shop with 180–200 orders a month.",
    start: 37,
    end: null,
  },
  {
    company: "BizzNTek",
    role: "Software Engineer",
    dates: "May 2023 – Sep 2024",
    summary:
      "Built core parts of a workforce platform serving 6,000+ users and led a move to modern .NET.",
    result: "Azure hosting cost cut by 15%.",
    start: 6,
    end: 22,
  },
  {
    company: "Apurba Global",
    role: "Software Engineer",
    dates: "Nov 2022 – May 2023",
    summary:
      "Built a Bangla screen reader that reached 1,000+ visually impaired users.",
    result: "Compatibility with modern .NET app controls raised from 60% to 90%.",
    start: 0,
    end: 6,
  },
];

export interface DiagramBox {
  title: string;
  note: string;
  highlight?: boolean;
}

export interface Work {
  company: string;
  title: string;
  description: string;
  stat?: { value: string; size: "large" | "medium" };
  result: string;
  /** Omit until the page exists; the card then shows no link. */
  link?: { href: string; label: string };
  /** Rows of boxes, joined by arrows from top to bottom. */
  diagram: { label: string; rows: DiagramBox[][] };
}

export const work: Work[] = [
  {
    company: "ReliSource",
    title: "Okta migration",
    description:
      "A clinical-research platform needed a new sign-in provider without losing a single account. I led the migration and built the batch system behind it, so a failed step could be retried safely.",
    stat: { value: "60,000+", size: "large" },
    result: "accounts moved in one run, with zero data loss",
    diagram: {
      label:
        "Accounts go from the old sign-in through a batch system with safe retries to Okta",
      rows: [
        [{ title: "Old sign-in", note: "60,000+ accounts" }],
        [{ title: "Batch system", note: "retries safely", highlight: true }],
        [{ title: "Okta", note: "zero lost" }],
      ],
    },
  },
  {
    company: "SoftRitual",
    title: "ClothStore",
    description:
      "The shop and back office for AHD Apparels, a cash-on-delivery business. I lead the three-person team and wrote most of the code. If a customer taps twice on a slow connection, they still get one order.",
    stat: { value: "180–200", size: "medium" },
    result: "orders a month, live since July 2026",
    link: { href: "https://ahdapparels.store", label: "Visit ahdapparels.store" },
    diagram: {
      label: "Two identical checkout requests produce one order",
      rows: [
        [
          { title: "Checkout", note: "first tap" },
          { title: "Checkout", note: "second tap" },
        ],
        [{ title: "One order", note: "never a duplicate", highlight: true }],
      ],
    },
  },
  {
    company: "SoftRitual",
    title: "LendR",
    description:
      "A web and Android app for money lent between people. Both sides confirm each loan, and two payments at the same moment can never exceed the balance. I lead the build.",
    result: "85 active users, with a Google Play release planned.",
    diagram: {
      label: "Lender and borrower both confirm one shared record",
      rows: [
        [
          { title: "Lender", note: "confirms" },
          { title: "Borrower", note: "confirms" },
        ],
        [{ title: "One record", note: "shared by both", highlight: true }],
      ],
    },
  },
];

export const writing = [
  {
    href: "/notes/cutting-sql-server-query-time-40-percent",
    title: "How I cut SQL Server query time 40%",
    summary:
      "A slow query in production: reading the real execution plan, finding the cause and proving the fix. July 2026.",
  },
  {
    href: "/notes/how-this-portfolio-works",
    title: "How this portfolio works",
    summary:
      "The choices behind this site, including what I decided not to build. July 2026.",
  },
];
