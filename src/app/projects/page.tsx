import type { Metadata } from "next";
import EditorialShell from "@/components/EditorialShell";
import ProfileRail from "@/components/ProfileRail";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — Eduardo R. Oliveira",
  description:
    "Shipped web and mobile projects built by Eduardo R. Oliveira, including Shelflog, Commissioningo, and Live Card Tracker.",
};

export default function ProjectsPage() {
  return (
    <EditorialShell rail={<ProfileRail activeNav="projects" />}>
      <header className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between gap-gutter-md">
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Projects
          </h1>
          <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
            {projects.length} shipped
          </span>
        </div>
        <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
          Shipped web and mobile products with architecture notes, trade-offs,
          and live links.
        </p>
      </header>

      <section
        aria-label="All shipped projects"
        className="flex flex-col border-b border-outline-variant"
      >
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} showFullStack />
        ))}
      </section>
    </EditorialShell>
  );
}
