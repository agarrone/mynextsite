"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useRef } from "react";
import { makeFrogReact } from "@/lib/frogReaction";

type Theme = "light" | "dark";

const applyTheme = (next: Theme) => {
  document.documentElement.classList.toggle("dark", next === "dark");
  document.body.classList.toggle("dark", next === "dark");
  document.documentElement.dataset.theme = next;
};

/** The theme itself is set before first paint, by RootDocument. */
export default function ThemeToggle({ label }: { label: string }) {
  const fade = useRef<ViewTransition | null>(null);

  useEffect(() => {
    applyTheme(document.documentElement.dataset.theme as Theme);
  }, []);

  const handleToggle = () => {
    const root = document.documentElement;
    const next: Theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    makeFrogReact(next === "dark" ? "sleep" : "surprise");

    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      applyTheme(next);
      return;
    }

    // The whole page fades from one theme to the other (see globals.css).
    root.dataset.themeFade = "";
    const transition = document.startViewTransition(() => applyTheme(next));
    fade.current = transition;
    transition.finished.finally(() => {
      if (fade.current === transition) delete root.dataset.themeFade;
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      data-cuelume-toggle
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
    >
      {/* globals.css shows the one of the theme. */}
      <Sun className="theme-sun h-4 w-4" />
      <Moon className="theme-moon h-4 w-4" />
    </button>
  );
}
