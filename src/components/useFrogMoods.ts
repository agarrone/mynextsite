import { useEffect, useState, type RefObject } from "react";
import { onFrogReaction, type FrogReaction } from "@/lib/frogReaction";

/** Without any sign of the visitor for this long, the frog falls asleep. */
const SLEEP_AFTER = 60_000;

const WINK_LENGTH = 350;
const WINK_EVERY = { min: 8_000, max: 16_000 };

const SURPRISE_LENGTH = 900;
/** The mouse surprises the frog within this distance, in pixels… */
const SURPRISE_DISTANCE = 110;
/** …when it moves faster than this, in pixels per millisecond. */
const SURPRISE_SPEED = 5;

const REACTION_LENGTH = { sleep: 1600, surprise: 900, wink: 600 };

/** Reaction to the buttons of the header; FrogTongue handles the tongue. */
export function useReaction() {
  const [reaction, setReaction] = useState<FrogReaction | null>(null);

  useEffect(() => {
    let timer = 0;
    const stop = onFrogReaction((next) => {
      if (next === "tongue") return;
      setReaction(next);
      clearTimeout(timer);
      timer = window.setTimeout(() => setReaction(null), REACTION_LENGTH[next]);
    });
    return () => {
      clearTimeout(timer);
      stop();
    };
  }, []);

  return reaction;
}

export function useAsleep() {
  const [asleep, setAsleep] = useState(false);

  useEffect(() => {
    let timer = 0;
    const wake = () => {
      setAsleep(false);
      clearTimeout(timer);
      timer = window.setTimeout(() => setAsleep(true), SLEEP_AFTER);
    };
    const events = ["pointermove", "pointerdown", "keydown", "scroll"];

    wake();
    events.forEach((name) => window.addEventListener(name, wake));
    return () => {
      clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, wake));
    };
  }, []);

  return asleep;
}

export function useWink() {
  const [winking, setWinking] = useState(false);

  useEffect(() => {
    const { min, max } = WINK_EVERY;
    const timer = setTimeout(
      () => setWinking(!winking),
      winking ? WINK_LENGTH : min + Math.random() * (max - min),
    );
    return () => clearTimeout(timer);
  }, [winking]);

  return winking;
}

export function useSurprise(ref: RefObject<HTMLElement | null>) {
  const [surprised, setSurprised] = useState(false);

  useEffect(() => {
    let timer = 0;
    let wasClose = false;
    let moves: { x: number; y: number; time: number }[] = [];

    const watch = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !ref.current) return;
      const { clientX: x, clientY: y, timeStamp: time } = event;
      const box = ref.current.getBoundingClientRect();
      const isClose =
        Math.hypot(x - box.left - box.width / 2, y - box.top - box.height / 2) <
        SURPRISE_DISTANCE;

      // Speed over the last moments, as a single move is too irregular.
      moves = [...moves.filter((move) => time - move.time < 80), { x, y, time }];
      const first = moves[0];
      const elapsed = time - first.time;
      // Too short a moment would make an ordinary move look fast.
      const speed =
        elapsed < 30 ? 0 : Math.hypot(x - first.x, y - first.y) / elapsed;

      if (isClose && !wasClose && speed > SURPRISE_SPEED) {
        setSurprised(true);
        clearTimeout(timer);
        timer = window.setTimeout(() => setSurprised(false), SURPRISE_LENGTH);
      }
      wasClose = isClose;
    };

    window.addEventListener("pointermove", watch);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointermove", watch);
    };
  }, [ref]);

  return surprised;
}
