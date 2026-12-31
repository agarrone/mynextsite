/** What the frog of the home page does when a button of the header is used. */
export type FrogReaction = "sleep" | "surprise" | "wink" | "ears" | "flag";

const EVENT = "frogreaction";

export const makeFrogReact = (reaction: FrogReaction) =>
  window.dispatchEvent(new CustomEvent(EVENT, { detail: reaction }));

export const onFrogReaction = (listener: (reaction: FrogReaction) => void) => {
  const handle = (event: Event) =>
    listener((event as CustomEvent<FrogReaction>).detail);
  window.addEventListener(EVENT, handle);
  return () => window.removeEventListener(EVENT, handle);
};
