"use client";

import { useEffect, useRef } from "react";
import { onFrogReaction } from "@/lib/frogReaction";

/** The tongue shoots when the mouse comes this close to the mouth, in pixels. */
const REACH = 110;
/** Rest between two shots while the mouse stays close, in milliseconds. */
const REST = 1500;
const OUT = 110;
const HOLD = 120;
const BACK = 170;

/**
 * Grid of the pixel art, once the image is displayed 80 pixels high: size of a
 * cell, and position of the centre of the mouth cell in the frog.
 */
const CELL = 1.382;
const MOUTH = { x: 37.3, y: 29.6 };

/** Towards the text below the frog, when it changes language; in cells. */
const TEXT = { x: 34, y: 62 };

/** The canvas is a square of cells around the mouth. */
const HALF = Math.ceil(REACH / CELL) + 6;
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

/** Tongue that tries to catch the mouse when it comes too close to the frog. */
export default function FrogTongue({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const frog = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!active || !canvas || !frog || !context) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let start = 0;
    let lastShot = -Infinity;
    let wasClose = false;
    // Position of the mouse from the mouth, in cells.
    let target = { x: 0, y: 0 };

    const animate = (now: number) => {
      const time = now - start;
      let extent = 1;
      if (time < OUT) extent = 1 - (1 - Math.max(0, time) / OUT) ** 2;
      else if (time > OUT + HOLD) extent = 1 - (time - OUT - HOLD) / BACK;

      if (extent <= 0 && time > OUT) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        frame = 0;
        lastShot = now;
        return;
      }
      draw(context, target.x * extent, target.y * extent);
      frame = requestAnimationFrame(animate);
    };

    const watch = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = frog.getBoundingClientRect();
      const x = event.clientX - box.left - MOUTH.x;
      const y = event.clientY - box.top - MOUTH.y;
      const distance = Math.hypot(x, y);
      const isClose = distance < REACH;
      const isEntering = isClose && !wasClose;
      wasClose = isClose;

      if (frame) {
        // Follow the mouse during the shot, as far as the tongue can go.
        const limit = Math.min(1, REACH / distance) / CELL;
        target = { x: x * limit, y: y * limit };
        return;
      }

      const now = performance.now();
      const rested = now - lastShot > REST;
      const isOnFrog = frog.contains(event.target as Node);
      if (isClose && rested && (isEntering || !isOnFrog)) {
        target = { x: x / CELL, y: y / CELL };
        start = now;
        frame = requestAnimationFrame(animate);
      }
    };

    const stopReacting = onFrogReaction((reaction) => {
      if (reaction !== "tongue") return;
      cancelAnimationFrame(frame);
      target = TEXT;
      start = performance.now();
      frame = requestAnimationFrame(animate);
    });

    window.addEventListener("pointermove", watch);
    return () => {
      stopReacting();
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
