import type { Metadata } from "next";
import EditorialShell from "@/components/EditorialShell";
import { ArrowOutwardIcon } from "@/components/Icons";
import ProfileRail from "@/components/ProfileRail";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description: `Get in touch with ${siteConfig.name}.`,
};

const channels = [
  {
    label: "Direct",
    title: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    action: "Send an email",
    external: false,
  },
  {
    label: "Professional",
    title: "LinkedIn",
    value: "linkedin.com/in/eduardo-rd-oliveira",
    href: siteConfig.linkedin,
    action: "View profile",
    external: true,
  },
  {
    label: "Code",
    title: "GitHub",
    value: "github.com/erduoliveira",
    href: siteConfig.github,
    action: "Browse repositories",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <EditorialShell rail={<ProfileRail activeNav="none" />}>
      <header className="flex flex-col gap-gutter-md">
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Get in Touch
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
          I&apos;m open to discussing US engineering roles, interesting
          projects, or technical conversations. Reach out directly through any
          of the channels below.
        </p>
      </header>

      <section
        aria-label="Contact channels"
        className="flex flex-col border-b border-outline-variant"
      >
        {channels.map((channel) => (
          <a
            key={channel.title}
            href={channel.href}
            target={channel.external ? "_blank" : undefined}
            rel={channel.external ? "noopener noreferrer" : undefined}
            className="group border-t border-outline-variant py-gutter-lg px-gutter-sm -mx-gutter-sm rounded-sm flex flex-col sm:flex-row sm:items-baseline justify-between gap-gutter-sm transition-colors duration-state-change ease-out hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm text-primary">
                {channel.label}
              </span>
              <h2 className="font-title text-title-lg text-on-surface">
                {channel.title}
              </h2>
              <p className="font-mono text-mono-md text-on-surface-variant">
                {channel.value}
              </p>
            </div>
            <span className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary group-hover:underline shrink-0">
              <span>{channel.action}</span>
              <ArrowOutwardIcon className="w-4 h-4 shrink-0" />
            </span>
          </a>
        ))}
      </section>
    </EditorialShell>
  );
}
