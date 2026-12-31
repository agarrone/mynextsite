import { flagDrawings } from "@/components/flagDrawings";
import type { Lang } from "@/content/i18n";

/** Size of a cell of the pixel art once the frog is 80 pixels wide. */
const CELL = 1.382;

/**
 * Flag raised by the frog when the language changes. It stays up from one page
 * to the next, so it is shown by globals.css, from the data-flag attribute of
 * the document: "up" on the page being left, "down" on the new one.
 */
export default function FrogFlag({ lang }: { lang: Lang }) {
  return (["fr", "en"] as const).map((flag) => (
    <svg
      key={flag}
      viewBox="0 0 80 60"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={`frog-flag ${flag === lang ? "frog-flag-here" : "frog-flag-there"}`}
      style={{
        width: 80 * CELL,
        height: 60 * CELL,
        left: -4.24,
        top: -10 * CELL,
      }}
    >
      {flagDrawings[flag].map((drawing, index) => (
        <g key={index}>
          {Object.entries(drawing).map(([color, path]) => (
            <path key={color} fill={color} d={path} />
          ))}
        </g>
      ))}
    </svg>
  ));
}
