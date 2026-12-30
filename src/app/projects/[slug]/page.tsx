import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import EditorialShell from "@/components/EditorialShell";
import {
  ArrowBackIcon,
  ArrowForwardIcon,
  ArrowOutwardIcon,
} from "@/components/Icons";
import ThemeToggle from "@/components/ThemeToggle";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { siteConfig } from "@/data/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.name} — Case Study · ${siteConfig.name}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  const rail = (
    <aside className="lg:sticky lg:top-gutter-xl flex flex-col gap-gutter-lg pb-gutter-lg lg:pb-0 border-b lg:border-b-0 border-outline-variant">
      <div className="flex items-center justify-between gap-gutter-sm">
        <Link
          href="/projects"
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline"
        >
          <ArrowBackIcon className="w-4 h-4 shrink-0" />
          <span>Back to Projects</span>
        </Link>
        <ThemeToggle compact />
      </div>

      <div className="flex flex-col gap-gutter-xs">
        <span className="font-mono text-label-sm text-secondary tabular-nums">
          Case Study · {project.badge} · {project.year}
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
          {project.name}
        </h1>
        <p className="font-body text-body-md text-on-surface-variant">
          By {siteConfig.name}
        </p>
      </div>

      {/* Project Quick Specs */}
      <dl className="border-t border-b border-outline-variant py-gutter-md flex flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <dt className="font-mono text-label-sm text-on-surface-variant">
            Platform
          </dt>
          <dd className="font-body text-body-md text-on-surface text-right">
            {project.platform}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <dt className="font-mono text-label-sm text-on-surface-variant">
            Role
          </dt>
          <dd className="font-body text-body-md text-on-surface text-right">
            {project.role}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <dt className="font-mono text-label-sm text-on-surface-variant">
            Status
          </dt>
          <dd className="font-body text-body-md text-on-surface text-right">
            {project.status}
          </dd>
        </div>
      </dl>

      {/* Section Outline */}
      <nav
        aria-label="Case study sections"
        className="flex flex-col gap-gutter-xs"
      >
        <a
          href="#motivation"
          className="py-gutter-xs font-label text-label-lg text-primary border-l-2 border-primary pl-gutter-sm"
        >
          01 · Motivation
        </a>
        <a
          href="#architecture"
          className="py-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface pl-gutter-sm transition-colors duration-state-change ease-out"
        >
          02 · Technical Architecture
        </a>
        <a
          href="#decisions"
          className="py-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface pl-gutter-sm transition-colors duration-state-change ease-out"
        >
          03 · Key Trade-offs
        </a>
      </nav>

      {/* Primary Actions */}
      <div className="flex flex-wrap items-center gap-gutter-sm">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ease-out hover:bg-primary-container hover:text-on-primary-container"
          >
            <span>Open {project.linkLabel ?? "Live App"}</span>
            <ArrowOutwardIcon className="w-4 h-4 shrink-0" />
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={
              project.link
                ? "inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface border border-outline-variant px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ease-out hover:bg-surface-container-low hover:border-primary"
                : "inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ease-out hover:bg-primary-container hover:text-on-primary-container"
            }
          >
            <span>Source Code</span>
            <ArrowOutwardIcon className="w-4 h-4 shrink-0" />
          </a>
        )}
      </div>
    </aside>
  );

  return (
    <EditorialShell rail={rail}>
      {/* Hero Preview */}
      {project.image && project.mobileImage ? (
        <figure className="grid grid-cols-1 sm:grid-cols-[1fr_190px] gap-gutter-md items-stretch">
          <div className="relative aspect-[16/10] border border-outline-variant rounded-sm overflow-hidden bg-surface-container-low">
            <Image
              src={project.image}
              alt={`${project.name} web dashboard preview`}
              fill
              sizes="(min-width: 1024px) 620px, 100vw"
              className={
                project.imagePosition === "center"
                  ? "object-cover object-center"
                  : "object-cover object-left-top"
              }
              priority
            />
          </div>
          <div className="relative aspect-[9/16] sm:aspect-auto min-h-[260px] border border-outline-variant rounded-sm overflow-hidden bg-surface-container-low">
            <Image
              src={project.mobileImage}
              alt={`${project.name} mobile companion preview`}
              fill
              sizes="(min-width: 640px) 190px, 100vw"
              className="object-cover object-top"
              priority
            />
          </div>
        </figure>
      ) : project.image ? (
        <div className="relative w-full aspect-[16/10] border border-outline-variant rounded-sm overflow-hidden bg-surface-container-low">
          <Image
            src={project.image}
            alt={`${project.name} application preview`}
            fill
            sizes="(min-width: 1024px) 840px, 100vw"
            className="object-cover object-left-top"
            priority
          />
        </div>
      ) : (
        <div className="border border-outline-variant rounded-sm bg-surface-container-low p-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between font-mono text-label-sm text-on-surface-variant">
            <span>{project.platform}</span>
            <span className="text-primary">{project.status}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-sm">
            {project.architecturePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-surface border border-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs"
              >
                <span className="font-mono text-label-sm text-primary">
                  {pillar.label}
                </span>
                <span className="font-title text-title-md text-on-surface">
                  {pillar.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 1. Motivation */}
      <section
        id="motivation"
        aria-labelledby="motivation-heading"
        className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-lg"
      >
        <h2
          id="motivation-heading"
          className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
        >
          Why I Built {project.name}
        </h2>
        {project.motivation.map((paragraph, index) => (
          <p
            key={index}
            className={
              index === 0
                ? "font-body text-body-lg text-on-surface-variant max-w-prose text-pretty"
                : "font-body text-body-md text-on-surface-variant max-w-prose text-pretty"
            }
          >
            {paragraph}
          </p>
        ))}

        {project.highlights && project.highlights.length > 0 && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface-variant"
              >
                <span
                  className="font-mono text-label-sm text-primary pt-0.5 shrink-0"
                  aria-hidden="true"
                >
                  —
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 2. Technical Architecture */}
      <section
        id="architecture"
        aria-labelledby="architecture-heading"
        className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-lg"
      >
        <h2
          id="architecture-heading"
          className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
        >
          Technical Architecture
        </h2>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center px-gutter-sm py-gutter-xs bg-surface-container-low border border-outline-variant rounded-sm font-mono text-label-sm text-on-surface-variant"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-xs">
          {project.architecturePillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-md flex flex-col gap-gutter-xs"
            >
              <span className="font-mono text-label-sm text-primary">
                {pillar.label}
              </span>
              <h3 className="font-title text-title-md text-on-surface">
                {pillar.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
          {project.architecture.split("\n\n").map((paragraph, index) => (
            <p
              key={index}
              className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* 3. Key Trade-offs */}
      <section
        id="decisions"
        aria-labelledby="decisions-heading"
        className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-lg"
      >
        <h2
          id="decisions-heading"
          className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
        >
          Key Engineering Trade-offs
        </h2>

        <div className="flex flex-col border-b border-outline-variant">
          {project.tradeOffs.map((item) => (
            <div
              key={item.title}
              className="border-t border-outline-variant py-gutter-md flex flex-col gap-gutter-xs"
            >
              <h3 className="font-title text-title-md text-on-surface">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Previous / Next Project Navigation */}
      <nav
        aria-label="Project navigation"
        className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-lg"
      >
        <Link
          href={`/projects/${previous.slug}`}
          className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-out"
        >
          Previous: {previous.name}
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline"
        >
          <span>Next: {next.name}</span>
          <ArrowForwardIcon className="w-4 h-4 shrink-0" />
        </Link>
      </nav>
    </EditorialShell>
  );
}
