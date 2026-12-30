export interface ArchitecturePillar {
  label: string;
  title: string;
  description: string;
}

export interface EngineeringTradeOff {
  title: string;
  description: string;
}

export interface Project {
  name: string;
  slug: string;
  badge: string;
  badgeAccent?: boolean;
  year: string;
  platform: string;
  role: string;
  status: string;
  shortDescription: string;
  motivation: string[];
  link?: string;
  linkLabel?: string;
  repoUrl?: string;
  architecture: string;
  architecturePillars: ArchitecturePillar[];
  tradeOffs: EngineeringTradeOff[];
  techStack: string[];
  cardTechStack: string[];
  image?: string;
  imagePosition?: "center" | "left-top";
  mobileImage?: string;
  highlights?: string[];
}

export const projects: Project[] = [
  {
    name: "Shelflog",
    slug: "shelflog",
    badge: "Web · Active",
    badgeAccent: true,
    year: "2025",
    platform: "Web Application",
    role: "Sole Full Stack Engineer",
    status: "Active in Production",
    shortDescription:
      "Digital bookshelf for tracking personal game collections — built to stop buying more and finally finish what's already on your shelf.",
    motivation: [
      "ShelfLog was built for players who like to track their games — especially those who want to stop buying more and finally finish what's already on their shelf.",
      "Whether you never started a game or stopped halfway through, it serves as a focused digital bookshelf for your collection without social-feed clutter.",
    ],
    link: "https://shelflog.eduoliveira.dev/demo",
    linkLabel: "Live App",
    architecture:
      "The frontend is a React single-page application built with Vite, TypeScript, Tailwind CSS and daisyUI, using TanStack Query for data fetching. It's hosted on Vercel, which also proxies API requests to the backend.\n\nThe backend is a NestJS REST API backed by MongoDB Atlas through Mongoose, running as a container on Fly.io.\n\nGame data comes from IGDB: a sync script pulls the catalog (names, covers, release dates and ratings) from the IGDB API into MongoDB, so game search runs directly against the app's own database.",
    architecturePillars: [
      {
        label: "Frontend",
        title: "React + Vite SPA",
        description:
          "Built with TypeScript, Tailwind CSS, daisyUI, and TanStack Query, hosted on Vercel with transparent API proxying.",
      },
      {
        label: "Backend",
        title: "NestJS + MongoDB",
        description:
          "Containerized NestJS REST API backed by MongoDB Atlas via Mongoose, deployed and scaled on Fly.io.",
      },
      {
        label: "Catalog",
        title: "IGDB Sync Script",
        description:
          "Syncs game metadata (titles, covers, release dates, and ratings) from IGDB into MongoDB for fast local search.",
      },
    ],
    tradeOffs: [
      {
        title: "Syncing the IGDB catalog into MongoDB over live API queries",
        description:
          "Pulling game metadata into the app's own MongoDB collection keeps search fast and predictable without exposing external rate limits or latency to end users.",
      },
      {
        title: "Vercel SPA hosting with proxied requests to Fly.io",
        description:
          "Serving the Vite frontend from Vercel while proxying API calls to the containerized NestJS backend on Fly.io simplifies CORS and keeps frontend/backend deploys independent.",
      },
    ],
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "NestJS",
      "MongoDB",
      "IGDB API",
      "Vercel",
      "Fly.io",
    ],
    cardTechStack: ["React", "TypeScript", "NestJS", "MongoDB"],
    image: "/shelflog-demo.png",
  },
  {
    name: "Commissioningo",
    slug: "commissioningo",
    badge: "Web + Mobile",
    year: "2025",
    platform: "Web + Mobile Companion",
    role: "Sole Full Stack Engineer",
    status: "Production",
    shortDescription:
      "Offline-first commissioning platform for industrial equipment, pairing a mobile checklist app for field technicians with a web dashboard for engineers.",
    motivation: [
      "Commissioningo was built for a friend working in engineering who needed to commission industrial equipment on sites with no internet connection.",
      "Technicians run each test's checklist on their phones completely offline, and everything syncs back once a connection is available. On the web, engineers follow the project's progress through a dependency graph grouped by system, see what's approved, rejected or still awaiting, and review the full execution history of every test.",
    ],
    link: "https://commissioningo.eduoliveira.dev/",
    linkLabel: "Live App",
    architecture:
      "The web dashboard is built with React and the mobile app with React Native, both backed by a NestJS API with PostgreSQL.\n\nThe mobile app is offline-first: tasks, answers and observations are stored on the device so technicians can keep working without connectivity, and changes are synchronized with the API when the device is back online.\n\nThe backend runs on Fly.io, with Neon as serverless PostgreSQL and Upstash for Redis.",
    architecturePillars: [
      {
        label: "Clients",
        title: "React + React Native",
        description:
          "Web dashboard with system dependency graphs for engineers, paired with a React Native mobile companion for field teams.",
      },
      {
        label: "Resilience",
        title: "Offline-First Sync",
        description:
          "Tasks, checklist answers, and field observations persist locally on-device and synchronize automatically when back online.",
      },
      {
        label: "Infrastructure",
        title: "NestJS · Neon · Upstash",
        description:
          "NestJS backend hosted on Fly.io backed by serverless PostgreSQL (Neon) and managed Redis (Upstash).",
      },
    ],
    tradeOffs: [
      {
        title: "Device-first persistence for zero-connectivity industrial sites",
        description:
          "Storing tasks, yes/no and numeric answers, and observations locally lets field technicians complete commissioning uninterrupted and reconcile changes once connectivity returns.",
      },
      {
        title: "System-grouped dependency graph with full execution history",
        description:
          "Organizing tests by system with explicit dependencies and live approved/rejected/awaiting states gives engineers clear traceability across every execution.",
      },
    ],
    techStack: [
      "React",
      "React Native",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "Fly.io",
    ],
    cardTechStack: ["React", "React Native", "NestJS", "PostgreSQL"],
    image: "/commissioningo-demo.png",
    mobileImage: "/commissioningo-mobile.jpg",
    highlights: [
      "Works fully offline in the field and syncs when back online",
      "Dependency graph of tests grouped by system",
      "Checklists with yes/no and numeric questions",
      "Execution history with answers and observations",
      "Live progress: approved, rejected and awaiting",
      "Web dashboard plus a mobile app for technicians",
    ],
  },
  {
    name: "Live Card Tracker",
    slug: "live-card-tracker",
    badge: "Mobile App · Open Source",
    year: "2026",
    platform: "Android APK (React Native)",
    role: "Creator & Full Stack Engineer",
    status: "Open Source (MIT)",
    shortDescription:
      "Self-hosted React Native Android app backed by Plaid to monitor US credit card spending across all cards in one place against bank or personal limits.",
    motivation: [
      "Tracking balances across multiple credit cards usually means jumping between separate banking apps — and banks only show your official credit limit, not the lower monthly cap you actually want to stay under.",
      "Live Card Tracker is a self-hosted credit card usage tracker distributed as a standalone Android APK backed by Plaid. It brings every card's used balance, recent activity, and personal spending limit ('Your limit') into a single view with clear usage bars and threshold tags.",
    ],
    repoUrl: "https://github.com/erduoliveira/live-card-tracker",
    architecture:
      "Structured as a pnpm TypeScript monorepo with three packages: @ret/shared for pure integer-cent money math and limit/usage calculations, @ret/api for the NestJS REST API, Prisma ORM, AES-256-GCM token encryption, Plaid client, and pg-boss sync worker, and @ret/mobile for the Expo / React Native Android APK using Expo Router, TanStack Query, native Plaid Link SDK, and Google Sign-In.\n\nSigned Plaid webhooks are persisted immediately by the API, while a separate pg-boss background worker runs on a schedule to drain queued syncs and reconcile balances via Plaid's transactions/sync and accounts/get endpoints.",
    architecturePillars: [
      {
        label: "Mobile APK",
        title: "Expo / React Native",
        description:
          "Standalone Android APK using Expo Router, TanStack Query, native Plaid Link SDK, and Google Sign-In.",
      },
      {
        label: "API & Security",
        title: "NestJS + AES-256-GCM",
        description:
          "NestJS REST API with Prisma ORM, Google OAuth JWKS verification, signed Plaid webhooks, and encrypted access tokens.",
      },
      {
        label: "Sync Worker",
        title: "pg-boss Queue",
        description:
          "Background worker drains queued Plaid syncs and reconciles card balances on a configurable schedule.",
      },
    ],
    tradeOffs: [
      {
        title: "Disconnect-between-cycles worker for serverless PostgreSQL",
        description:
          "Instead of holding persistent idle DB connections, the API records webhooks immediately and the pg-boss worker connects on a schedule, drains queued syncs, and disconnects so serverless databases like Neon can auto-suspend.",
      },
      {
        title: "Shared pure integer-cent math package across mobile and API",
        description:
          "Keeping all monetary calculations, cent-entry keypad logic, and limit percentages in @ret/shared using integer cents eliminates floating-point rounding bugs and guarantees identical totals on client and server.",
      },
    ],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Plaid API",
      "pg-boss",
      "Docker",
    ],
    cardTechStack: ["React Native", "TypeScript", "NestJS", "Plaid API"],
    image: "/live-card-tracker-demo.jpeg",
    imagePosition: "center",
    highlights: [
      "Per-card usage bars with Almost maxed (>= 90%) and Maxed out (>= 100%) tags",
      "Personal spending limits ('Your limit') with live cent-entry keypad preview",
      "Manual bank limit fallback when a bank omits balances.limit via Plaid",
      "Multi-segment portfolio overview bar across all active cards",
      "Pull-to-refresh balances, recent transactions, and automatic Plaid item cleanup",
      "Self-hostable via Docker Compose or Fly.io + Neon PostgreSQL",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project;
  next: Project;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next };
}
