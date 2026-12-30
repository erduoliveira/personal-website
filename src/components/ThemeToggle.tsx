"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/Icons";

const THEME_STORAGE_KEY = "eduoliveira-theme";

type Theme = "light" | "dark";

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures (e.g. private browsing restrictions)
    }
  };

  const nextLabel = theme === "dark" ? "Light" : "Dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={mounted ? `Switch to ${nextLabel.toLowerCase()} mode` : "Toggle color theme"}
      title={mounted ? `Switch to ${nextLabel.toLowerCase()} mode` : "Toggle color theme"}
      className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface-container-low border border-outline-variant rounded-sm font-mono text-label-sm text-on-surface-variant hover:text-on-surface hover:border-primary transition-colors duration-state-change ease-out cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {mounted && theme === "dark" ? (
        <SunIcon className="w-3.5 h-3.5 shrink-0" />
      ) : (
        <MoonIcon className="w-3.5 h-3.5 shrink-0" />
      )}
      {!compact && <span>{mounted ? nextLabel : "Dark"}</span>}
    </button>
  );
}
