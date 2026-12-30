import type { Metadata } from "next";
import EditorialShell from "@/components/EditorialShell";
import ProfileRail from "@/components/ProfileRail";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Terms of Service — ${siteConfig.name}`,
  description: `Terms of Service for ${siteConfig.name}'s personal website.`,
};

export default function TermsPage() {
  return (
    <EditorialShell rail={<ProfileRail activeNav="none" />}>
      <article className="flex flex-col gap-gutter-lg max-w-prose">
        <header className="flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg">
          <span className="font-mono text-label-sm text-on-surface-variant">
            Legal · Terms
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Terms of Service
          </h1>
          <p className="font-mono text-label-sm text-on-surface-variant tabular-nums">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </header>

        <div className="flex flex-col gap-gutter-lg font-body text-body-md text-on-surface-variant">
          <section className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface">
              01 · Acceptance of Terms
            </h2>
            <p className="text-pretty">
              By accessing and using this website (the &quot;Site&quot;), you
              accept and agree to be bound by these Terms of Service. If you do
              not agree to these terms, please do not use the Site.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              02 · Use of the Site
            </h2>
            <p className="text-pretty">
              This Site is a personal portfolio website provided for
              informational purposes only. You may browse the content for
              personal, non-commercial use. You agree not to misuse the Site or
              help anyone else do so.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              03 · Intellectual Property
            </h2>
            <p className="text-pretty">
              All content on this Site, including text, graphics, code snippets,
              and project descriptions, is the property of {siteConfig.name}{" "}
              unless otherwise noted. You may not reproduce or distribute any
              content without prior written permission.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              04 · Disclaimer of Warranties
            </h2>
            <p className="text-pretty">
              The Site is provided &quot;as is&quot; without any warranties,
              express or implied. {siteConfig.name} makes no representations or
              warranties regarding the accuracy or completeness of the content
              on this Site.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              05 · Limitation of Liability
            </h2>
            <p className="text-pretty">
              To the fullest extent permitted by law, {siteConfig.name} shall
              not be liable for any indirect, incidental, special, or
              consequential damages arising out of or in connection with your
              use of this Site.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              06 · External Links
            </h2>
            <p className="text-pretty">
              This Site may contain links to third-party websites. These links
              are provided for convenience only. {siteConfig.name} has no
              control over the content of those sites and accepts no
              responsibility for them.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              07 · Changes to Terms
            </h2>
            <p className="text-pretty">
              {siteConfig.name} reserves the right to modify these terms at any
              time. Continued use of the Site after any changes constitutes your
              acceptance of the new terms.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              08 · Contact
            </h2>
            <p className="text-pretty">
              If you have any questions about these Terms of Service, please
              contact{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-primary underline underline-offset-2 hover:text-primary-container"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </EditorialShell>
  );
}
