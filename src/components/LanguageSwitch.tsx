"use client";

import { Languages } from "lucide-react";
import { usePagePath } from "@/lib/usePagePath";
import { useRef, type MouseEvent } from "react";
import { ui, type Lang } from "@/content/i18n";
import { flipTo } from "@/lib/flipText";
import { makeFrogReact } from "@/lib/frogReaction";

export default function LanguageSwitch({ lang }: { lang: Lang }) {
  const pathname = usePagePath();
  const other: Lang = lang === "fr" ? "en" : "fr";
  const href =
    lang === "fr"
      ? `/en${pathname === "/" ? "" : pathname}`
      : pathname.replace(/^\/en/, "") || "/";

  // The other page, fetched as soon as the visitor points at the link.
  const page = useRef<{ href: string; html: Promise<string | null> }>(null);
  const isLeaving = useRef(false);
  const load = () => {
    if (page.current?.href !== href) {
      const html = fetch(href, { signal: AbortSignal.timeout(1500) })
        .then((response) => (response.ok ? response.text() : null))
        .catch(() => null);
      page.current = { href, html };
    }
    return page.current.html;
  };

  const handleClick = async (event: MouseEvent) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    event.preventDefault();
    if (isLeaving.current) return;
    isLeaving.current = true;

    // Coming back to this page must not show it in the other language.
    window.addEventListener("pageshow", (show) => {
      if (show.persisted) window.location.reload();
    });
    try {
      const html = await load();
      if (html) {
        makeFrogReact("flag");
        document.documentElement.dataset.flag = "up";
        await flipTo(new DOMParser().parseFromString(html, "text/html"));
        // Read by RootDocument: the new page takes over without its entrance.
        sessionStorage.setItem("flipped", String(window.scrollY));
      }
    } finally {
      window.location.assign(href);
    }
  };

  return (
    <a
      href={href}
      onPointerEnter={load}
      onFocus={load}
      onClick={handleClick}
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
