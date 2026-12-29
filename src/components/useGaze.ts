import { useEffect, useState, type RefObject } from "react";

/** Direction of the mouse: x from -2 (left) to 2 (right), y from -1 (up) to 1. */
export type Gaze = { x: number; y: number };

/** Distance in pixels at which the eyes are fully turned. */
const REACH = 120;

/** Where to look to follow the mouse, or null when there is no mouse around. */
export function useGaze(ref: RefObject<HTMLElement | null>) {
  const [gaze, setGaze] = useState<Gaze | null>(null);

  useEffect(() => {
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !ref.current) return;
      const box = ref.current.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      // The eyes sit in the upper quarter of the frog.
      const dy = event.clientY - (box.top + box.height / 4);
      const reach = Math.max(REACH, Math.hypot(dx, dy));
      const x = Math.round((dx / reach) * 2);
      const y = Math.round((dy / reach) * 1.2);
      setGaze((previous) =>
        previous?.x === x && previous.y === y ? previous : { x, y },
      );
    };
    const rest = () => setGaze(null);

    window.addEventListener("pointermove", follow);
    document.documentElement.addEventListener("mouseleave", rest);
    return () => {
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("mouseleave", rest);
    };
  }, [ref]);

  return gaze;
}
