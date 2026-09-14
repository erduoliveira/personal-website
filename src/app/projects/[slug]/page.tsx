import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getProjectBySlug, projects } from "@/data/projects";
import type { Metadata } from "next";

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
    title: `${project.name} — Eduardo R. Oliveira`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm mb-10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-4 h-4"
          >
            <path
              fillRule="evenodd"
              d="M17 10a.75.75 0 0 1-.75.75H5.612l4.158 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.612 9.25H16.25A.75.75 0 0 1 17 10Z"
              clipRule="evenodd"
            />
          </svg>
          Back to Projects
        </Link>

        <div className="flex justify-between" />
        <div>
          <h1 className="text-4xl font-extrabold text-slate-50 mb-3">
            {project.name}
          </h1>
          <div className="w-12 h-1 bg-cyan-500 mb-8 rounded-full" />
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-200 rounded-lg text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold rounded-lg transition-colors mb-8"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M12.232 4.232a2.5 2.5 0 0 1 3.536 3.536l-1.225 1.224a.75.75 0 0 0 1.061 1.06l1.224-1.224a4 4 0 0 0-5.656-5.656l-3 3a4 4 0 0 0 .225 5.865.75.75 0 0 0 .977-1.138 2.5 2.5 0 0 1-.142-3.667l3-3Z" />
              <path d="M11.603 7.963a.75.75 0 0 0-.977 1.138 2.5 2.5 0 0 1 .142 3.667l-3 3a2.5 2.5 0 0 1-3.536-3.536l1.225-1.224a.75.75 0 0 0-1.061-1.06l-1.224 1.224a4 4 0 1 0 5.656 5.656l3-3a4 4 0 0 0-.225-5.865Z" />
            </svg>
            Check it out
          </a>
        )}

        {project.mobileImage ? (
          <figure className="relative mb-20 sm:mb-24">
            <div className="relative w-full aspect-[21/10] rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl">
              <Image
                src={project.image}
                alt={`${project.name} web dashboard screenshot`}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover object-left-top"
                priority
              />
            </div>
            <div className="absolute -bottom-14 sm:-bottom-16 right-3 sm:right-8 w-24 sm:w-36 md:w-40 rounded-[1.25rem] sm:rounded-[1.75rem] bg-slate-950 p-1 sm:p-1.5 ring-1 ring-slate-600 shadow-2xl shadow-cyan-500/10">
              <div className="relative aspect-[1080/2126] rounded-[1rem] sm:rounded-[1.4rem] overflow-hidden bg-white">
                <Image
                  src={project.mobileImage}
                  alt={`${project.name} mobile app screenshot`}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            </div>
          </figure>
        ) : (
          <div className="relative w-full aspect-video mb-10 rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl">
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="prose prose-invert max-w-none space-y-6 mb-10">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h2 className="text-slate-50 font-semibold text-lg mb-3 flex items-center gap-2">
              <span className="text-cyan-400">📋</span> Overview
            </h2>
            <p className="text-slate-300 leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.highlights && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h2 className="text-slate-50 font-semibold text-lg mb-4 flex items-center gap-2">
                <span className="text-cyan-400">✨</span> Key Features
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-5 h-5 text-cyan-400 shrink-0"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h2 className="text-slate-50 font-semibold text-lg mb-3 flex items-center gap-2">
              <span className="text-cyan-400">🏗️</span> Architecture
            </h2>
            <div className="text-slate-300 leading-relaxed space-y-4">
              {project.architecture.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
