"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { playHoverSound } from "@/lib/hoverSound";

/** Delay before the background leaves when the mouse is between two rows. */
const LEAVE_DELAY = 120;
const HOVER_VOLUME = 0.35;

/**
 * List whose hovered row, marked with data-row, gets a background that glides
 * from one row to the next, as on noechague.com.
 */
export default function GlidingList({ children }: { children: ReactNode }) {
  const markerRef = useRef<HTMLSpanElement>(null);
  const currentRow = useRef<Element | null>(null);
  const leaveTimer = useRef(0);
  const soundRow = useRef<Element | null>(null);

  const hide = () => {
    clearTimeout(leaveTimer.current);
    currentRow.current = null;
    markerRef.current?.removeAttribute("data-visible");
  };

  const handlePointerOver = (event: PointerEvent<HTMLDivElement>) => {
    const marker = markerRef.current;
    if (event.pointerType === "touch" || !marker) return;

    const row = (event.target as Element).closest("[data-row]");
    clearTimeout(leaveTimer.current);
    if (!row) {
      leaveTimer.current = window.setTimeout(hide, LEAVE_DELAY);
      return;
    }
    if (row === currentRow.current) return;

    const list = event.currentTarget.getBoundingClientRect();
    const { top, bottom } = row.getBoundingClientRect();
    const previousTop = parseFloat(marker.style.top) || 0;
    // The edge in front moves faster, so the background stretches on its way.
    marker.dataset.direction = top - list.top < previousTop ? "up" : "down";

    // Coming from outside the list, it appears in place.
    marker.toggleAttribute("data-jump", !currentRow.current);
    marker.style.top = `${top - list.top}px`;
    marker.style.bottom = `${list.bottom - bottom}px`;
    // Applies the new position before transitions are turned back on.
    void marker.offsetHeight;
    marker.removeAttribute("data-jump");
    marker.dataset.visible = "";
    currentRow.current = row;
  };

  // Sounds follow the moves of the mouse only, not rows scrolling under it.
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    if (!event.movementX && !event.movementY) return;

    const row = (event.target as Element).closest("[data-row]");
    const previous = soundRow.current;
    if (!row || row === previous) return;
    soundRow.current = row;

    const isAbove =
      previous !== null &&
      row.getBoundingClientRect().top < previous.getBoundingClientRect().top;
    playHoverSound(isAbove ? "back" : "forward", HOVER_VOLUME);
  };

  const handlePointerLeave = () => {
    soundRow.current = null;
    hide();
  };

  return (
    <div
      className="relative isolate"
      onPointerOver={handlePointerOver}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span ref={markerRef} aria-hidden="true" className="row-marker" />
      {children}
    </div>
  );
}
