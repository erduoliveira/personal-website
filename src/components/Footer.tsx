import Link from "next/link";
import { siteConfig } from "@/data/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md font-mono text-label-sm text-on-surface-variant">
      <span className="tabular-nums">
        © {currentYear} {siteConfig.name} · {siteConfig.locationShort}
      </span>

      <div className="flex flex-wrap items-center gap-gutter-md">
        <a
          href={`mailto:${siteConfig.email}`}
          className="hover:text-primary transition-colors duration-state-change ease-out"
        >
          Email
        </a>
        <a
          href={siteConfig.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors duration-state-change ease-out"
        >
          LinkedIn
        </a>
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-primary transition-colors duration-state-change ease-out"
        >
          GitHub
        </a>
        <Link
          href="/contact"
          className="hover:text-primary transition-colors duration-state-change ease-out"
        >
          Contact
        </Link>
        <Link
          href="/terms"
          className="hover:text-primary transition-colors duration-state-change ease-out"
        >
          Terms
        </Link>
        <Link
          href="/privacy"
          className="hover:text-primary transition-colors duration-state-change ease-out"
        >
          Privacy
        </Link>
      </div>
    </footer>
  );
}
