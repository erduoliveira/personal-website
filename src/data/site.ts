export const siteConfig = {
  name: "Eduardo R. Oliveira",
  role: "Full Stack Developer",
  statusLabel: "Open to US Roles",
  locationShort: "Oviedo, FL",
  locationFull: "Oviedo, FL, USA",
  workAuth: "US L-2 Visa",
  workAuthShort: "L-2 Visa",
  experienceYears: "5+ years",
  experienceShort: "5+ yrs",
  experienceRange: "2019–2026",
  bio: "5+ years building scalable web and mobile applications with TypeScript, React, Next.js, Node.js, and C# .NET.",
  email: "eduardo82926@gmail.com",
  github: "https://github.com/erduoliveira",
  linkedin: "https://linkedin.com/in/eduardo-rd-oliveira",
  resumeUrl: "https://erduoliveira.github.io/resume",
  education: {
    degree: "B.S. Computer Engineering",
    institution: "UTFPR",
    institutionFull: "UTFPR — Universidade Tecnológica Federal do Paraná",
    period: "Jul 2015 — Jul 2021",
  },
} as const;

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  description: string;
  tags?: string[];
  link?: { href: string; label: string };
}

export const experiences: ExperienceItem[] = [
  {
    title: "Career Break — Family & Personal Projects",
    company: "Family & Personal Projects",
    period: "Jul 2025 — Present",
    description:
      "Relocated to Oviedo, FL; took time off to care for my daughter while continuing to build and ship Shelflog, Commissioningo, and Live Card Tracker.",
    link: { href: "/projects", label: "See what I've been building" },
  },
  {
    title: "Senior Full Stack Developer · Grupo Boticário",
    company: "Grupo Boticário",
    period: "Jan 2023 — Jun 2025",
    description:
      "Led development of microfrontend architecture and scalable backend services for one of Brazil's largest beauty groups across React, C#, Node.js, NestJS, PostgreSQL, MongoDB, AWS, and Docker.",
    tags: [
      "React",
      "Microfrontends",
      "C#",
      "Node.js",
      "NestJS",
      "MongoDB",
      "PostgreSQL",
      "AWS",
      "Docker",
      "CI/CD",
    ],
  },
  {
    title: "Full Stack Developer → Tech Lead · Axion Digital",
    company: "Axion Digital",
    period: "Sep 2020 — Dec 2022",
    description:
      "Joined as Full Stack Intern and progressed to Tech Lead within two years, architecting and delivering full-stack web and React Native mobile applications.",
    tags: [
      "React",
      "React Native",
      "Next.js",
      "Node.js",
      "NestJS",
      "MongoDB",
      "AWS",
      "GCP",
      "Docker",
      "Strapi",
    ],
  },
  {
    title: "QA Intern · Cielo",
    company: "Cielo",
    period: "Jan 2019 — Dec 2019",
    description:
      "Developed and maintained automated test suites using BDD methodology with Cucumber, Java, Ruby, and JavaScript.",
    tags: ["Java", "Ruby", "JavaScript", "Cucumber", "BDD"],
  },
];
