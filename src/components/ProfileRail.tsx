import Link from "next/link";
import { DownloadIcon, SouthIcon } from "@/components/Icons";
import ThemeToggle from "@/components/ThemeToggle";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";

export type PrimaryNavSection = "projects" | "experience" | "none";

interface ProfileRailProps {
  activeNav?: PrimaryNavSection;
  isHome?: boolean;
}

export default function ProfileRail({
  activeNav = "projects",
  isHome = false,
}: ProfileRailProps) {
  const projectCount = String(projects.length).padStart(2, "0");

  const projectsHref = isHome ? "#projects" : "/projects";
  const experienceHref = isHome ? "#experience" : "/#experience";

  const navLinkClass = (section: PrimaryNavSection) =>
    activeNav === section
      ? "flex items-center justify-between py-gutter-xs font-label text-label-lg text-primary border-l-2 border-primary pl-gutter-sm"
      : "flex items-center justify-between py-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-on-surface pl-gutter-sm transition-colors duration-state-change ease-out";

  const mobileNavLinkClass = (section: PrimaryNavSection) =>
    activeNav === section
      ? "text-primary border-b-2 border-primary pb-gutter-xs"
      : "text-on-surface-variant hover:text-on-surface pb-gutter-xs transition-colors duration-state-change ease-out";

  return (
    <aside className="lg:sticky lg:top-gutter-xl flex flex-col gap-gutter-md lg:gap-gutter-lg pb-gutter-lg lg:pb-0 border-b lg:border-b-0 border-outline-variant">
      {/* Status Chip + Theme Toggle */}
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface-container-low border border-outline-variant rounded-sm font-mono text-label-sm text-on-surface">
          <span
            className="w-2 h-2 rounded-full bg-secondary shrink-0"
            aria-hidden="true"
          />
          <span>{siteConfig.statusLabel}</span>
        </span>

        <div className="flex items-center gap-gutter-sm">
          <span className="lg:hidden font-mono text-label-sm text-on-surface-variant hidden sm:inline">
            {siteConfig.locationShort} · {siteConfig.workAuthShort}
          </span>
          <ThemeToggle compact />
        </div>
      </div>

      {/* Name & Role */}
      <div className="flex flex-col items-start gap-gutter-xs">
        {isHome ? (
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
            {siteConfig.name}
          </h1>
        ) : (
          <Link
            href="/"
            className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface hover:text-primary transition-colors duration-state-change ease-out text-balance"
          >
            {siteConfig.name}
          </Link>
        )}

        <p className="font-title text-title-md text-on-surface-variant">
          <span className="hidden lg:inline">{siteConfig.role}</span>
          <span className="lg:hidden">
            {siteConfig.role} · {siteConfig.experienceShort}
          </span>
        </p>
      </div>

      {/* Bio (Desktop) */}
      <p className="hidden lg:block font-body text-body-md text-on-surface-variant text-pretty">
        {siteConfig.bio}
      </p>

      {/* Recruiter Quick Facts (Desktop) */}
      <dl className="hidden lg:flex border-t border-b border-outline-variant py-gutter-md flex-col gap-gutter-sm">
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <dt className="font-mono text-label-sm text-on-surface-variant">
            Location
          </dt>
          <dd className="font-body text-body-md text-on-surface">
            {siteConfig.locationFull}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <dt className="font-mono text-label-sm text-on-surface-variant">
            Work Auth
          </dt>
          <dd className="font-body text-body-md text-on-surface">
            {siteConfig.workAuth}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-gutter-sm">
          <dt className="font-mono text-label-sm text-on-surface-variant">
            Experience
          </dt>
          <dd className="font-body text-body-md text-on-surface tabular-nums">
            {siteConfig.experienceYears}
          </dd>
        </div>
      </dl>

      {/* Primary Navigation (Desktop Vertical) */}
      <nav
        aria-label="Primary sections"
        className="hidden lg:flex flex-col gap-gutter-xs"
      >
        <Link href={projectsHref} className={navLinkClass("projects")}>
          <span>Projects</span>
          <span className="font-mono text-label-sm tabular-nums">
            {projectCount}
          </span>
        </Link>
        <Link href={experienceHref} className={navLinkClass("experience")}>
          <span>Experience</span>
          <span className="font-mono text-label-sm tabular-nums">
            {siteConfig.experienceRange}
          </span>
        </Link>
      </nav>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <a
          href={siteConfig.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ease-out hover:bg-primary-container hover:text-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <DownloadIcon className="w-4 h-4 shrink-0" />
          <span>Download CV</span>
        </a>

        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex items-center justify-center gap-gutter-sm bg-surface text-on-surface border border-outline-variant px-gutter-md py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ease-out hover:bg-surface-container-low hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span>Email Me</span>
        </a>
      </div>

      {/* Compact Horizontal Section Nav (Mobile) */}
      <nav
        aria-label="Primary sections"
        className="flex lg:hidden items-center gap-gutter-lg pt-gutter-xs font-label text-label-lg"
      >
        <Link href={projectsHref} className={mobileNavLinkClass("projects")}>
          Projects
        </Link>
        <Link href={experienceHref} className={mobileNavLinkClass("experience")}>
          Experience
        </Link>
      </nav>

      {/* Direct Links (Desktop) */}
      <div className="hidden lg:flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs font-mono text-label-sm text-on-surface-variant">
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors duration-state-change ease-out"
        >
          GitHub
        </a>
        <span aria-hidden="true">·</span>
        <a
          href={siteConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors duration-state-change ease-out"
        >
          LinkedIn
        </a>
        <span aria-hidden="true">·</span>
        <a
          href={`mailto:${siteConfig.email}`}
          className="hover:text-primary transition-colors duration-state-change ease-out"
        >
          {siteConfig.email}
        </a>
      </div>

      {/* Scroll Cue (Home Desktop Only) */}
      {isHome && (
        <a
          href="#experience"
          className="hidden lg:inline-flex items-center gap-gutter-xs pt-gutter-md border-t border-outline-variant font-mono text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-out"
        >
          <SouthIcon className="w-4 h-4 shrink-0" />
          <span>Scroll for Experience</span>
        </a>
      )}
    </aside>
  );
}
