"use client";

import { Languages } from "lucide-react";
import { usePagePath } from "@/lib/usePagePath";
import { ui, type Lang } from "@/content/i18n";

export default function LanguageSwitch({ lang }: { lang: Lang }) {
  const pathname = usePagePath();
  const other: Lang = lang === "fr" ? "en" : "fr";
  const href =
    lang === "fr"
      ? `/en${pathname === "/" ? "" : pathname}`
      : pathname.replace(/^\/en/, "") || "/";

  return (
    <a
      href={href}
      hrefLang={other}
      lang={other}
      title={ui[lang].switchTitle}
      aria-label={ui[lang].switchTitle}
      className="flex h-9 w-9 items-center justify-center text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
    >
      <Languages className="h-4 w-4" />
    </a>
  );
}
