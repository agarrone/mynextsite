"use client";

import { useEffect, useRef } from "react";
import { catchCursor, type CaughtCursor } from "@/lib/caughtCursor";
import { onFrogReaction } from "@/lib/frogReaction";

/** The tongue shoots when the mouse comes this close to the mouth, in pixels. */
const REACH = 110;
/** Rest between two shots while the mouse stays close, in milliseconds. */
const REST = 1500;
const OUT = 110;
const HOLD = 120;
const BACK = 170;

/** How long the frog keeps the mouse it has caught, in milliseconds. */
const CATCH = 2500;
/** Once it has let go, it leaves the mouse alone for this long. */
const CATCH_REST = 6000;
/** Pulling on the mouse stretches the tongue by this many pixels at most. */
const STRETCH = 20;

/**
 * Grid of the pixel art, once the image is displayed 80 pixels high: size of a
 * cell, and position of the centre of the mouth cell in the frog.
 */
const CELL = 1.382;
const MOUTH = { x: 37.3, y: 29.6 };

/** Towards the text below the frog, when it changes language; in cells. */
const TEXT = { x: 34, y: 62 };

/** The canvas is a square of cells around the mouth. */
const HALF = Math.ceil((REACH + STRETCH) / CELL) + 6;
const SIZE = 2 * HALF + 1;
/** Drawn larger than displayed, like the frog images, to stay sharp. */
const SCALE = 3;

const colors = {
  mouth: "#6f2f2c",
  edge: "#9a4d50",
  shade: "#c96c6e",
  body: "#da8a8d",
  light: "#edadb2",
};

/** Rows of the open mouth: first and last column, from the mouth cell. */
const openMouth = [
  { y: -1, from: -5, to: 4 },
  { y: 0, from: -3, to: 5 },
  { y: 1, from: -1, to: 4 },
];

function draw(context: CanvasRenderingContext2D, tipX: number, tipY: number) {
  const cell = (x: number, y: number, color: string) => {
    context.fillStyle = color;
    context.fillRect((x + HALF) * SCALE, (y + HALF) * SCALE, SCALE, SCALE);
  };

  context.clearRect(0, 0, SIZE * SCALE, SIZE * SCALE);
  for (const { y, from, to } of openMouth) {
    for (let x = from; x <= to; x++) cell(x, y, colors.mouth);
  }

  const length = Math.hypot(tipX, tipY);
  if (length < 1) return;

  const margin = 5;
  for (
    let y = Math.floor(Math.min(0, tipY)) - margin;
    y <= Math.max(0, tipY) + margin;
    y++
  ) {
    for (
      let x = Math.floor(Math.min(0, tipX)) - margin;
      x <= Math.max(0, tipX) + margin;
      x++
    ) {
      const along = Math.min(
        1,
        Math.max(0, (x * tipX + y * tipY) / length ** 2),
      );
      const offsetY = y - along * tipY;
      const toAxis = Math.hypot(x - along * tipX, offsetY);
      const toTip = Math.hypot(x - tipX, y - tipY);
      // A strip with a rounder tip.
      const depth = Math.max(1.5 - toAxis, 2.6 - toTip);

      if (depth >= 0) {
        const isLight = Math.hypot(x - tipX + 1, y - tipY + 1) < 1;
        cell(
          x,
          y,
          isLight ? colors.light : offsetY > 0.6 ? colors.shade : colors.body,
        );
      } else if (depth > -1) {
        cell(x, y, colors.edge);
      }
    }
  }
}

/** Tongue that catches the mouse for a moment when it comes too close to the frog. */
export default function FrogTongue({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Kept when the frog changes pose, so that it doesn't catch again at once.
  const nextShot = useRef(0);
  const wasClose = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const frog = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!active || !canvas || !frog || !context) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let start = 0;
    let isAimedAtMouse = false;
    let caught: CaughtCursor | null = null;
    let failsafe = 0;
    // Positions from the mouth, in pixels: the mouse, and the tip of the tongue.
    let mouse = { x: 0, y: 0 };
    let tip = { x: 0, y: 0 };
    let anchor = { x: 0, y: 0 };

    const shoot = (x: number, y: number) => {
      tip = { x, y };
      start = performance.now();
      frame = requestAnimationFrame(animate);
    };

    /** Lets the mouse go, and pulls the tongue back. */
    const release = (isInstant = false) => {
      if (!caught) return;
      clearTimeout(failsafe);
      caught.release(isInstant);
      caught = null;
      start = performance.now() - OUT - HOLD;
      nextShot.current = performance.now() + CATCH_REST;
    };
    const releaseNow = () => release(true);

    const seize = () => {
      const box = frog.getBoundingClientRect();
      anchor = { ...tip };
      caught = catchCursor(
        { x: box.left + MOUTH.x + tip.x, y: box.top + MOUTH.y + tip.y },
        releaseNow,
      );
      start = performance.now();
      // Animations stop in a hidden page; the mouse must come back anyway.
      failsafe = window.setTimeout(releaseNow, CATCH + 500);
    };

    const hold = (now: number) => {
      const pullX = mouse.x - anchor.x;
      const pullY = mouse.y - anchor.y;
      const pull = Math.hypot(pullX, pullY);
      const stretch = pull ? (STRETCH * (1 - Math.exp(-pull / 90))) / pull : 0;
      const next = {
        x: tip.x + (anchor.x + pullX * stretch - tip.x) * 0.3,
        y: tip.y + (anchor.y + pullY * stretch - tip.y) * 0.3,
      };
      caught?.move(next.x - tip.x, next.y - tip.y);
      tip = next;
      draw(context, tip.x / CELL, tip.y / CELL);
      if (now - start > CATCH) release();
    };

    const animate = (now: number) => {
      frame = requestAnimationFrame(animate);
      if (caught) {
        hold(now);
        return;
      }

      const time = now - start;
      let extent = 1;
      if (time < OUT) extent = 1 - (1 - Math.max(0, time) / OUT) ** 2;
      else if (time > OUT + HOLD) extent = 1 - (time - OUT - HOLD) / BACK;

      if (extent <= 0 && time > OUT) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        cancelAnimationFrame(frame);
        frame = 0;
        nextShot.current = Math.max(nextShot.current, now + REST);
        return;
      }
      draw(context, (tip.x * extent) / CELL, (tip.y * extent) / CELL);

      // The tongue is fully out: the mouse is caught unless it has escaped.
      if (isAimedAtMouse && time >= OUT) {
        isAimedAtMouse = false;
        if (Math.hypot(mouse.x - tip.x, mouse.y - tip.y) < 1) seize();
      }
    };

    const watch = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = frog.getBoundingClientRect();
      const x = event.clientX - box.left - MOUTH.x;
      const y = event.clientY - box.top - MOUTH.y;
      mouse = { x, y };
      const distance = Math.hypot(x, y);
      const isClose = distance < REACH;
      const isEntering = isClose && !wasClose.current;
      wasClose.current = isClose;
      if (caught) return;

      if (frame) {
        // Follow the mouse during the shot, as far as the tongue can go.
        if (isAimedAtMouse) {
          const limit = Math.min(1, REACH / distance);
          tip = { x: x * limit, y: y * limit };
        }
        return;
      }

      // It must leave and come back to be caught again.
      if (isEntering && performance.now() > nextShot.current && !event.buttons) {
        isAimedAtMouse = true;
        shoot(x, y);
      }
    };

    const stopReacting = onFrogReaction((reaction) => {
      if (reaction !== "tongue") return;
      releaseNow();
      cancelAnimationFrame(frame);
      isAimedAtMouse = false;
      shoot(TEXT.x * CELL, TEXT.y * CELL);
    });

    const escapes = ["blur", "scroll", "keydown", "pagehide"];
    escapes.forEach((name) => window.addEventListener(name, releaseNow));
    document.documentElement.addEventListener("mouseleave", releaseNow);
    window.addEventListener("pointermove", watch);
    return () => {
      releaseNow();
      stopReacting();
      escapes.forEach((name) => window.removeEventListener(name, releaseNow));
      document.documentElement.removeEventListener("mouseleave", releaseNow);
      window.removeEventListener("pointermove", watch);
      cancelAnimationFrame(frame);
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      width={SIZE * SCALE}
      height={SIZE * SCALE}
      aria-hidden="true"
      className="pointer-events-none absolute max-w-none"
      style={{
        width: SIZE * CELL,
        height: SIZE * CELL,
        left: MOUTH.x - (SIZE * CELL) / 2,
        top: MOUTH.y - (SIZE * CELL) / 2,
      }}
    />
  );
}
