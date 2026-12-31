"use client";

import { play } from "cuelume";
import Link from "next/link";
import { usePagePath } from "@/lib/usePagePath";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { playHoverSound } from "@/lib/hoverSound";
import { pagePath, pages, ui, type Lang, type PageKey } from "@/content/i18n";

/** The whoosh is naturally louder than the other sounds of the site. */
const NAVIGATE_VOLUME = 0.25;

const navPages: PageKey[] = ["home", "work", "writing", "speaking"];

type Props = {
  lang: Lang;
  onNavigate?: () => void;
};

export default function NavLinks({ lang, onNavigate }: Props) {
  const pathname = usePagePath();
  const current = navPages.findIndex(
    (page) => pagePath(page, lang) === pathname,
  );

  // Remembers the item the dot comes from, so that it can fly to the new one.
  const [move, setMove] = useState({ from: current, to: current });
  if (move.to !== current) setMove({ from: move.to, to: current });
  const rows = move.from < 0 || current < 0 ? 0 : move.from - current;
  const flight = {
    "--rows": rows,
    "--swing": `${-(10 + (Math.abs(rows) - 1) * 3)}px`,
  } as CSSProperties;

  // A light tick on each item, rising down the list and falling back up.
  const lastHovered = useRef(-1);
  const playHover = (event: PointerEvent, index: number) => {
    const direction = index < lastHovered.current ? "back" : "forward";
    lastHovered.current = index;
    if (event.pointerType === "mouse") playHoverSound(direction, 0.5);
  };

  return (
    <ul className="flex flex-col gap-1 text-sm lg:text-[14px] lg:leading-5">
      {navPages.map((page, index) => {
        const href = pagePath(page, lang);
        const isCurrent = index === current;

        return (
          <li key={page} className="relative">
            {isCurrent && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${rows ? "nav-dot" : ""}`}
                style={flight}
              >
                <span className="absolute left-0 top-[calc(50%-2px)] h-1 w-1 rounded-full bg-[var(--text-primary)]" />
              </span>
            )}
            <Link
              href={href}
              onClick={() => {
                if (!isCurrent)
                  play("navigate", {
                    emphasis: "subtle",
                    volume: NAVIGATE_VOLUME,
                  });
                onNavigate?.();
              }}
              onPointerEnter={(event) => playHover(event, index)}
              aria-current={isCurrent ? "page" : undefined}
              className={`relative inline-block py-1 transition-colors hover:text-[var(--text-primary)] ${
                isCurrent
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <span
                className="nav-label"
                data-current={isCurrent || undefined}
                data-pushed={(isCurrent && rows !== 0) || undefined}
              >
                {page === "home" ? ui[lang].home : pages[page].name[lang]}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
