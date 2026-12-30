import Link from "next/link";
import EditorialShell from "@/components/EditorialShell";
import { ArrowForwardIcon } from "@/components/Icons";
import ProfileRail from "@/components/ProfileRail";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { experiences, siteConfig } from "@/data/site";

export default function HomePage() {
  return (
    <EditorialShell rail={<ProfileRail activeNav="projects" isHome />}>
      {/* 1. Selected Projects (Above the Fold) */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="flex flex-col gap-gutter-md"
      >
        <header className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-baseline gap-gutter-md">
            <h2
              id="projects-heading"
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
            >
              Selected Projects
            </h2>
            <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
              {projects.length} shipped
            </span>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline"
          >
            <span>All projects</span>
            <ArrowForwardIcon className="w-4 h-4 shrink-0" />
          </Link>
        </header>

        <div className="flex flex-col border-b border-outline-variant">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* 2. Condensed Experience & Education */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="flex flex-col gap-gutter-lg"
      >
        <header className="flex flex-wrap items-baseline justify-between gap-gutter-md">
          <h2
            id="experience-heading"
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
          >
            Experience
          </h2>
          <span className="font-mono text-label-sm text-on-surface-variant">
            <span className="hidden sm:inline">
              {siteConfig.education.degree} · {siteConfig.education.institution}
            </span>
            <span className="sm:hidden">
              B.S. {siteConfig.education.institution}
            </span>
          </span>
        </header>

        <div className="flex flex-col border-b border-outline-variant">
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="border-t border-outline-variant py-gutter-md grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-gutter-xs sm:gap-gutter-sm items-baseline"
            >
              <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                {exp.period}
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-on-surface">
                  {exp.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </EditorialShell>
  );
}
