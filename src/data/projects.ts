export interface Project {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  link: string;
  architecture: string;
  techStack: string[];
  image: string;
  mobileImage?: string;
  highlights?: string[];
}

export const projects: Project[] = [
  {
    name: "Shelflog",
    slug: "shelflog",
    shortDescription:
      "Shelflog is a personal project that aims to track games. It serves as a digital bookshelf for my gaming collection.",
    description:
      "ShelfLog was built for players who like to track their games — especially those who want to stop buying more and finally finish what’s already on their shelf. Whether you never started it or stopped halfway through, this is your place to close the loop.",
    link: "https://shelflog.eduoliveira.dev/demo",
    architecture:
      "The frontend is a React single-page application built with Vite, TypeScript, Tailwind CSS and daisyUI, using TanStack Query for data fetching. It's hosted on Vercel, which also proxies API requests to the backend.\n\nThe backend is a NestJS REST API backed by MongoDB Atlas through Mongoose, running as a container on Fly.io.\n\nGame data comes from IGDB: a sync script pulls the catalog (names, covers, release dates and ratings) from the IGDB API into MongoDB, so game search runs directly against the app's own database.",
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "NestJS",
      "MongoDB",
      "IGDB API",
      "Vercel",
      "Fly.io",
    ],
    image: "/shelflog-demo.png",
  },
  {
    name: "Commissioningo",
    slug: "commissioningo",
    shortDescription:
      "An offline-first commissioning app for industrial equipment, with a web dashboard for engineers and a mobile app for field teams.",
    description:
      "Commissioningo was built for a friend working in engineering who needed to commission industrial equipment on sites with no internet connection. Technicians run each test's checklist on their phones completely offline, and everything syncs back once a connection is available. On the web, engineers follow the project's progress through a dependency graph grouped by system, see what's approved, rejected or still awaiting, and review the full execution history of every test.",
    link: "https://commissioningo.eduoliveira.dev/",
    architecture:
      "The web dashboard is built with React and the mobile app with React Native, both backed by a NestJS API with PostgreSQL.\n\nThe mobile app is offline-first: tasks, answers and observations are stored on the device so technicians can keep working without connectivity, and changes are synchronized with the API when the device is back online.\n\nThe backend runs on Fly.io, with Neon as serverless PostgreSQL and Upstash for Redis.",
    techStack: [
      "React",
      "React Native",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "Fly.io",
    ],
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
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
