import Link from "next/link";
import EditorialShell from "@/components/EditorialShell";
import { ArrowBackIcon } from "@/components/Icons";
import ProfileRail from "@/components/ProfileRail";

export default function NotFound() {
  return (
    <EditorialShell rail={<ProfileRail activeNav="none" />}>
      <section className="border-t border-b border-outline-variant py-section flex flex-col gap-gutter-md">
        <span className="font-mono text-label-sm text-secondary tabular-nums">
          404 · Not Found
        </span>
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          Page not found
        </h1>
        <p className="font-body text-body-md text-on-surface-variant max-w-prose">
          The page you requested does not exist or may have moved.
        </p>
        <div className="pt-gutter-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline"
          >
            <ArrowBackIcon className="w-4 h-4 shrink-0" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </EditorialShell>
  );
}
