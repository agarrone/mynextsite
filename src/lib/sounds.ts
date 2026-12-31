import { play } from "cuelume";

/** Brings these cues, naturally louder, down to the level of the other sounds. */
const volumes = { navigate: 0.25, open: 0.3, close: 0.42 };

export function playSound(name: keyof typeof volumes) {
  play(name, { emphasis: "subtle", volume: volumes[name] });
}

/** Light tick when the mouse reaches an item: higher going down a list, lower going up. */
export function playHoverSound(direction: "forward" | "back", volume: number) {
  // Browsers keep pages silent until the visitor's first click.
  if (!navigator.userActivation?.hasBeenActive) return;
  play("select", {
    emphasis: "normal",
    // The falling tick is naturally louder than the rising one.
    volume: direction === "back" ? volume * 0.8 : volume,
    direction,
  });
}
