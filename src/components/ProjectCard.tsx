import Image from "next/image";
import Link from "next/link";
import { ArrowForwardIcon, ArrowOutwardIcon } from "@/components/Icons";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  showFullStack?: boolean;
}

export default function ProjectCard({
  project,
  showFullStack = false,
}: ProjectCardProps) {
  const stack = showFullStack ? project.techStack : project.cardTechStack;

  return (
    <article className="bg-surface border-t border-outline-variant py-gutter-md grid grid-cols-1 md:grid-cols-[1fr_210px] gap-gutter-md md:gap-gutter-lg items-center">
      <div className="flex flex-col gap-gutter-sm min-w-0">
        <header className="flex items-baseline justify-between gap-gutter-md">
          <div className="flex flex-wrap items-baseline gap-x-gutter-sm gap-y-gutter-xs">
            <h3 className="font-title text-title-lg text-on-surface">
              <Link
                href={`/projects/${project.slug}`}
                className="hover:text-primary transition-colors duration-state-change ease-out"
              >
                {project.name}
              </Link>
            </h3>
            <span
              className={`font-mono text-label-sm ${
                project.badgeAccent
                  ? "text-secondary"
                  : "text-on-surface-variant"
              }`}
            >
              {project.badge}
            </span>
          </div>
          <span className="font-mono text-label-sm text-on-surface-variant tabular-nums shrink-0">
            {project.year}
          </span>
        </header>

        <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm">
          {stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center px-gutter-sm py-gutter-xs bg-surface-container-low border border-outline-variant rounded-sm font-mono text-label-sm text-on-surface-variant"
            >
              {tech}
            </span>
          ))}
        </div>

        <footer className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline"
          >
            <span>Case Study</span>
            <ArrowForwardIcon className="w-4 h-4 shrink-0" />
          </Link>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-out"
            >
              <span>{project.linkLabel ?? "Live App"}</span>
              <ArrowOutwardIcon className="w-4 h-4 shrink-0" />
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-out"
            >
              <span>Source Code</span>
              <ArrowOutwardIcon className="w-4 h-4 shrink-0" />
            </a>
          )}
        </footer>
      </div>

      <Link
        href={`/projects/${project.slug}`}
        className="order-first md:order-last block border border-outline-variant rounded-sm overflow-hidden bg-surface-container-low hover:border-primary transition-colors duration-state-change ease-out"
      >
        {project.image ? (
          <div className="relative w-full aspect-[4/3]">
            <Image
              src={project.image}
              alt={`${project.name} application preview`}
              fill
              sizes="(min-width: 768px) 210px, 100vw"
              className="object-cover object-left-top"
            />
          </div>
        ) : (
          <div className="w-full aspect-[4/3] p-gutter-md flex flex-col justify-between bg-surface-container-low">
            <div className="flex items-center justify-between font-mono text-label-sm text-on-surface-variant">
              <span>APK</span>
              <span className="text-primary">MIT</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <div className="h-1.5 w-full bg-surface-container-highest rounded-none overflow-hidden">
                <div className="h-full w-3/4 bg-primary" />
              </div>
              <div className="h-1.5 w-full bg-surface-container-highest rounded-none overflow-hidden">
                <div className="h-full w-2/5 bg-secondary" />
              </div>
              <span className="font-mono text-label-sm text-on-surface-variant pt-gutter-xs">
                {project.platform}
              </span>
            </div>
          </div>
        )}
      </Link>
    </article>
  );
}
