import type { Lang } from "@/content/i18n";

const poses: Record<Lang, string> = {
  fr: "/frog/baguette.png",
  en: "/frog/tea.png",
};

/**
 * The frog when the language changes: a baguette for French, a cup of tea for
 * English. The pose stays from one page to the next, so it is shown by
 * globals.css, from the data-greeting attribute of the document: "leaving" on
 * the page being left, "arriving" on the new one.
 */
export default function FrogGreeting({ lang }: { lang: Lang }) {
  return (["fr", "en"] as const).map((pose) => (
    <img
      key={pose}
      src={poses[pose]}
      alt=""
      decoding="sync"
      className={`frog-greeting ${pose === lang ? "frog-greeting-here" : "frog-greeting-there"}`}
    />
  ));
}
