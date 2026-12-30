import type { Metadata } from "next";
import EditorialShell from "@/components/EditorialShell";
import ProfileRail from "@/components/ProfileRail";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Privacy Policy — ${siteConfig.name}`,
  description: `Privacy Policy for ${siteConfig.name}'s personal website.`,
};

export default function PrivacyPage() {
  return (
    <EditorialShell rail={<ProfileRail activeNav="none" />}>
      <article className="flex flex-col gap-gutter-lg max-w-prose">
        <header className="flex flex-col gap-gutter-md border-b border-outline-variant pb-gutter-lg">
          <span className="font-mono text-label-sm text-on-surface-variant">
            Legal · Privacy
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Privacy Policy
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
              01 · Introduction
            </h2>
            <p className="text-pretty">
              This Privacy Policy explains how {siteConfig.name} (&quot;I&quot;,
              &quot;me&quot;, or &quot;my&quot;) handles information when you
              visit this personal portfolio website (the &quot;Site&quot;).
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              02 · Information I Do Not Collect
            </h2>
            <p className="text-pretty">
              This Site does not use tracking cookies, analytics services, or
              collect any personally identifiable information automatically. I
              do not maintain user accounts and do not store any data submitted
              through this Site.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              03 · Information You Voluntarily Provide
            </h2>
            <p className="text-pretty">
              If you choose to contact me via email at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-primary underline underline-offset-2 hover:text-primary-container"
              >
                {siteConfig.email}
              </a>
              , I will receive your email address and any information you
              include in your message. This information is used solely to
              respond to your inquiry.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              04 · Local Preferences &amp; Cookies
            </h2>
            <p className="text-pretty">
              This Site does not set tracking cookies on your browser. Your
              selected color theme (light or dark) is stored locally in your
              browser&apos;s{" "}
              <code className="font-mono text-mono-md bg-surface-container-low border border-outline-variant px-gutter-xs py-0.5 rounded-sm text-on-surface">
                localStorage
              </code>{" "}
              and is never transmitted to a server. Third-party hosting services
              may set operational cookies required for infrastructure delivery.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              05 · Third-Party Services
            </h2>
            <p className="text-pretty">
              This Site may be hosted on Vercel and contains links to external
              platforms such as GitHub and LinkedIn. These third-party services
              have their own privacy policies, and I am not responsible for
              their privacy practices.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              06 · Children&apos;s Privacy
            </h2>
            <p className="text-pretty">
              This Site is not directed to children under the age of 13, and I
              do not knowingly collect personal information from children.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              07 · Changes to This Policy
            </h2>
            <p className="text-pretty">
              I reserve the right to update this Privacy Policy at any time.
              Changes will be reflected by updating the &quot;Last updated&quot;
              date at the top of this page.
            </p>
          </section>

          <section className="flex flex-col gap-gutter-sm border-t border-outline-variant pt-gutter-lg">
            <h2 className="font-headline text-headline-md text-on-surface">
              08 · Contact
            </h2>
            <p className="text-pretty">
              If you have any questions about this Privacy Policy, please
              contact me at{" "}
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
