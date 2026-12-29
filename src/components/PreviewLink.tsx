"use client";

import {
  useEffect,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { ArrowUpRight } from "lucide-react";
import RowLink from "@/components/RowLink";

/** Space between the card and its row, and between the card and the window. */
const GAP = 4;
const MARGIN = 8;

type Props = {
  href: string;
  /** Content of the card. */
  card: ReactNode;
  className?: string;
  children: ReactNode;
};

/**
 * Row showing a card of the page it links to, on hover or keyboard focus.
 * On a touch screen, a first tap opens the card and a tap on it follows the link.
 */
export default function PreviewLink({ href, card, className, children }: Props) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const cardRef = useRef<HTMLAnchorElement>(null);
  const isTouch = useRef(false);

  const isOpen = () => cardRef.current?.matches(":popover-open") ?? false;

  const show = () => {
    const link = linkRef.current;
    const popover = cardRef.current;
    if (!link || !popover?.showPopover || isOpen()) return;

    popover.toggleAttribute("data-touch", isTouch.current);
    popover.showPopover();
    const row = link.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = popover;
    const above = row.top - GAP - height;
    const below = row.bottom + GAP;
    // Above the row, or below it when only that side has room.
    const isBelow = above < MARGIN && below + height <= innerHeight - MARGIN;

    popover.dataset.side = isBelow ? "bottom" : "top";
    popover.style.top = `${isBelow ? below : Math.max(above, MARGIN)}px`;
    popover.style.left = `${row.left + (row.width - width) / 2}px`;
  };

  const hide = () => {
    if (isOpen()) cardRef.current?.hidePopover();
  };

  // Opens on moves of the mouse only, not when the page scrolls under it.
  const handlePointerMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    if (event.movementX || event.movementY) show();
  };

  const handleClick = (event: MouseEvent) => {
    if (!isTouch.current || isOpen()) return;
    show();
    // Without a card to show, the link works as usual.
    if (isOpen()) event.preventDefault();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      isTouch.current = false;
      if (event.key === "Escape") hide();
    };
    const handlePointerDown = (event: globalThis.PointerEvent) => {
      isTouch.current = event.pointerType === "touch";
      const target = event.target as Node;
      const isInside =
        linkRef.current?.contains(target) || cardRef.current?.contains(target);
      if (!isInside) hide();
    };
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("scroll", hide);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <>
      <RowLink
        ref={linkRef}
        href={href}
        className={className}
        onPointerMove={handlePointerMove}
        onPointerLeave={(event) => {
          if (event.pointerType !== "touch") hide();
        }}
        onClick={handleClick}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) show();
        }}
        onBlur={(event) => {
          if (!cardRef.current?.contains(event.relatedTarget)) hide();
        }}
      >
        {children}
      </RowLink>
      <a
        ref={cardRef}
        popover="manual"
        href={href}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        className="preview-card"
        onClick={hide}
      >
        {card}
        <ArrowUpRight size={16} aria-hidden="true" className="preview-arrow" />
      </a>
    </>
  );
}
