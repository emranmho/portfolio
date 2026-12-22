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

export interface Point {
  title: string;
  text: string;
}

export interface Job {
  company: string;
  role: string;
  dates: string;
  summary: string;
  result: string;
  location: string;
  details: Point[];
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
    location: "Remote (US-based)",
    details: [
      {
        title: "60,000+ accounts moved to Okta",
        text: "Led the migration for a clinical-research platform and built the .NET 10 batch system behind it. It ran once, with zero data loss.",
      },
      {
        title: "Error rate down by about 25%",
        text: "I own six .NET services that talk over Azure Service Bus. I added circuit breakers and monitoring for messages that fail, so problems are caught early.",
      },
      {
        title: "Average query time down by 40%",
        text: "Fixed repeated queries and redesigned indexes and stored procedures across three high-traffic services, from 850 ms to 510 ms.",
      },
      {
        title: "Recovery time down by about 20%",
        text: "Built dashboards and alerts with New Relic, Application Insights and Seq. I also write post-mortems and runbooks for failures that come back.",
      },
      {
        title: "Deployments in 30 minutes, not 45",
        text: "Redesigned the Docker builds in Azure DevOps, with tests running in parallel and better caching.",
      },
    ],
    start: 22,
    end: null,
  },
  {
    company: "SoftRitual",
    role: "Co-Founder & Lead Engineer, part-time",
    dates: "Dec 2025 – Present",
    summary: "I lead a three-person team that builds and runs its own products.",
    result: "Two live products, including a shop with 180–200 orders a month.",
    location: "Dhaka, part-time",
    details: [
      {
        title: "Two live products",
        text: "ClothStore handles 180–200 orders a month. LendR, for web and Android, has 85 active users.",
      },
      {
        title: "I own how we build",
        text: "Architecture, code review and automated releases with GitHub Actions and Docker, backed by 2,100+ automated tests.",
      },
      {
        title: "An old system made modern",
        text: "With one other developer, I led StockLine's move from a legacy ASP.NET MVC app to a .NET 10 API with a React front end.",
      },
    ],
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
    location: "Dhaka, Bangladesh",
    details: [
      {
        title: "Manual work down by about 40%",
        text: "Built core modules of a workforce-management platform with 6,000+ users, covering spend monitoring and project assignment.",
      },
      {
        title: "Moved to .NET 8 with no downtime",
        text: "Led the migration of a multi-customer app from .NET Framework. Azure hosting cost fell by 15%.",
      },
      {
        title: "Throughput up by about 20% at peak",
        text: "Built an order-processing pipeline on Azure Service Bus that retries failed messages and tracks the ones that never succeed.",
      },
      {
        title: "Unexplained failures down by about 35%",
        text: "Added structured logging, so one request can be followed across the whole system.",
      },
    ],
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
    location: "Dhaka, Bangladesh",
    details: [
      {
        title: "A Bangla screen reader",
        text: "Built it with Windows accessibility APIs for 1,000+ visually impaired users.",
      },
      {
        title: "Compatibility up from 60% to 90%",
        text: "Extended support across modern .NET app controls, so more of what is on screen can be read aloud.",
      },
    ],
    start: 0,
    end: 6,
  },
];

export interface DiagramBox {
  title: string;
  note: string;
  highlight?: boolean;
}

export interface DiagramSpec {
  label: string;
  /** Rows of boxes, joined by arrows from top to bottom. */
  rows: DiagramBox[][];
}

export interface Work {
  /** Anchor on the work page. */
  slug: string;
  company: string;
  title: string;
  description: string;
  stat?: { value: string; size: "large" | "medium" };
  result: string;
  /** The live product, when it is public. */
  live?: { href: string; label: string };
  diagram: DiagramSpec;
  role: string;
  builtWith: string;
  details: Point[];
}

export const work: Work[] = [
  {
    slug: "okta-migration",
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
    role: "Led the migration, built the system",
    builtWith: ".NET 10, Dapper, Polly, OAuth 2.0",
    details: [
      {
        title: "Sending an account twice does no harm",
        text: "When a request fails halfway, you often can't tell whether it arrived. Processing is repeatable, so any account can safely be sent again.",
      },
      {
        title: "Temporary failures are retried",
        text: "The batch system waits and tries again, so a brief network or service problem doesn't stop the run.",
      },
      {
        title: "Access tokens are reused",
        text: "The system signs in to Okta as an application and keeps its token, instead of asking for a new one with every request.",
      },
    ],
  },
  {
    slug: "clothstore",
    company: "SoftRitual",
    title: "ClothStore",
    description:
      "The shop and back office for AHD Apparels, a cash-on-delivery business. I lead the three-person team and wrote most of the code. If a customer taps twice on a slow connection, they still get one order.",
    stat: { value: "180–200", size: "medium" },
    result: "orders a month, live since July 2026",
    live: { href: "https://ahdapparels.store", label: "Visit ahdapparels.store" },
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
    role: "Lead a team of three, wrote most of the code",
    builtWith: ".NET 10, PostgreSQL, Next.js, Docker",
    details: [
      {
        title: "One order, even with two taps",
        text: "A repeated checkout request returns the original order instead of creating a second one.",
      },
      {
        title: "Stock and coupons stay correct",
        text: "When two customers order at the same moment, they can't both take the last item or the same coupon.",
      },
      {
        title: "Staff access changes at once",
        text: "There are 65 separate permissions, checked live, so removing someone's access takes effect immediately.",
      },
      {
        title: "Tested before every release",
        text: "850+ automated tests, with releases automated through GitHub Actions and Docker.",
      },
    ],
  },
  {
    slug: "lendr",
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
    role: "Lead the build",
    builtWith: ".NET 10, PostgreSQL, React, Android",
    details: [
      {
        title: "Both people agree on every loan",
        text: "The other person approves or rejects each loan, and either side can record part payments.",
      },
      {
        title: "Payments can't exceed the balance",
        text: "Even if two payments are made at the same moment, together they can't come to more than is owed.",
      },
      {
        title: "Sign in with a password, Google or fingerprint",
        text: "Device tokens change with use, and a reused token is detected.",
      },
      {
        title: "One codebase for web and Android",
        text: "Both come from the same React and TypeScript code, backed by 1,300+ automated tests.",
      },
    ],
  },
];

export const writing = [
  {
    href: "/writing/cutting-sql-server-query-time-40-percent",
    title: "How I cut SQL Server query time 40%",
    summary:
      "A slow query in production: reading the real execution plan, finding the cause and proving the fix. July 2026.",
  },
  {
    href: "/writing/how-this-portfolio-works",
    title: "How this portfolio works",
    summary:
      "The choices behind this site, including what I decided not to build. July 2026.",
  },
];

export const otherWork = [
  {
    title: "StockLine",
    text: "An inventory system for our stock business. I led its modernization in a two-person team: all nine feature areas moved from a legacy ASP.NET MVC app to a .NET 10 API and a React front end on PostgreSQL.",
  },
  {
    title: "Cleanout",
    text: "A small command-line tool, written in Go, that deletes old temp and log files. I built it to learn Go.",
    href: "https://github.com/emranmho/cleanout",
  },
];

export const skills = [
  { label: "Backend", value: "C#, .NET 10 and 8, ASP.NET Core, Entity Framework Core, Dapper" },
  { label: "Cloud and releases", value: "Azure, Docker, Azure DevOps, GitHub Actions" },
  { label: "Databases", value: "SQL Server, PostgreSQL, query tuning and indexing" },
  { label: "Reliability", value: "New Relic, Application Insights, Seq, Polly, incident response" },
  { label: "Security", value: "OAuth 2.0, Okta, JWT, role-based access" },
  { label: "Frontend and testing", value: "React, Next.js, TypeScript, xUnit, Playwright" },
];

export const education = {
  degree: "B.Sc. in Computer Science & Engineering",
  school: "American International University-Bangladesh (AIUB)",
  detail: "2019 – 2022, GPA 3.63 out of 4.00",
  certificate: "New Relic Verified Foundation",
  certificateDetail: "New Relic, December 2026, valid until December 2028",
};
