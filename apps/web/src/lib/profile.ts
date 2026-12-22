// Home page copy. It lives in the site, not behind the API, so the page still
// renders in full when the API is down.

export const profile = {
  name: "Mohammodullah Emran",
  email: "mhoemran@gmail.com",
  linkedin: "https://www.linkedin.com/in/emranmho",
  github: "https://github.com/emranmho",
  // Set to "/Mohammodullah-Emran-Resume.pdf" once the corrected PDF is in public/;
  // the Resume buttons stay hidden until then.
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
    summary:
      "My own company. Three friends and I work on it part-time, building and running our own products.",
    result: "Two live products, including a shop with 180–200 orders a month.",
    location: "Dhaka, Bangladesh",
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
