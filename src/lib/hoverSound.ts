import { play } from "cuelume";

/** Light tick when the mouse reaches an item: higher going down a list, lower going up. */
export function playHoverSound(direction: "forward" | "back", volume: number) {
  // Browsers keep pages silent until the visitor's first click.
  if (!navigator.userActivation?.hasBeenActive) return;
  play("select", { emphasis: "subtle", volume, direction });
}
