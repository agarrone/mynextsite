type Point = { x: number; y: number };

export type CaughtCursor = {
  move: (dx: number, dy: number) => void;
  release: (isInstant: boolean) => void;
};

/** Time for the drawn cursor to join the real one, in milliseconds. */
const RETURN = 200;
/** A click further than this from the drawn cursor is not what was aimed at. */
const NEAR = 24;

/** The arrow of the system: black on a Mac, white elsewhere. */
function drawCursor() {
  const isMac = /Mac/.test(navigator.platform);
  const cursor = document.createElement("div");
  cursor.style.cssText = "position:absolute;left:0;top:0;width:14px;height:20px";
  cursor.innerHTML = `<svg width="14" height="20" viewBox="-1.5 -1.5 14 20" style="position:absolute;left:-1.5px;top:-1.5px;overflow:visible"><path d="M0 0v14.5l3.4-3.2 2.2 5.2 2.4-1-2.2-5.1h4.7z" fill="${isMac ? "#000" : "#fff"}" stroke="${isMac ? "#fff" : "#000"}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
  return cursor;
}

/**
 * Gives the impression that the cursor is held: a page cannot stop the real
 * one, so a clear layer hides it and a drawn cursor takes its place. The layer
 * also keeps the page from reacting to a mouse that nobody sees. `onPress` is
 * called on a click, which must free the cursor.
 */
export function catchCursor(at: Point, onPress: () => void): CaughtCursor {
  const layer = document.createElement("div");
  const cursor = drawCursor();
  let drawn = { ...at };
  let real = { ...at };
  let isLeaving = false;

  const place = (point: Point) => {
    cursor.style.transform = `translate(${point.x}px, ${point.y}px)`;
  };
  const follow = (event: PointerEvent) => {
    real = { x: event.clientX, y: event.clientY };
  };
  const remove = () => {
    window.removeEventListener("pointermove", follow);
    layer.remove();
  };

  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;z-index:1000;overflow:hidden;cursor:none";
  layer.append(cursor);
  place(drawn);
  window.addEventListener("pointermove", follow);
  document.body.append(layer);

  layer.addEventListener("click", (event) => {
    const isNear =
      Math.hypot(event.clientX - drawn.x, event.clientY - drawn.y) < NEAR;
    onPress();
    remove();
    if (!isNear) return;
    // Passes the click on to what the visitor sees under the cursor.
    document
      .elementFromPoint(event.clientX, event.clientY)
      ?.dispatchEvent(new MouseEvent("click", event));
  });

  return {
    move(dx, dy) {
      drawn = { x: drawn.x + dx, y: drawn.y + dy };
      place(drawn);
    },
    release(isInstant) {
      if (isLeaving) return;
      isLeaving = true;
      if (isInstant) {
        remove();
        return;
      }
      const from = drawn;
      const start = performance.now();
      const glide = (now: number) => {
        const left = (1 - Math.min(1, Math.max(0, now - start) / RETURN)) ** 3;
        drawn = {
          x: real.x + (from.x - real.x) * left,
          y: real.y + (from.y - real.y) * left,
        };
        place(drawn);
        if (left > 0) requestAnimationFrame(glide);
        else remove();
      };
      requestAnimationFrame(glide);
      // In case the page is hidden meanwhile and animations stop.
      setTimeout(remove, RETURN + 300);
    },
  };
}
