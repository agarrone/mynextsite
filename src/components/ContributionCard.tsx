import type { Lang } from "@/content/i18n";
import type { Contributions } from "@/lib/contributions";

const CELL = 10;
const STEP = 13;

type Props = {
  contributions: Contributions;
  lang: Lang;
};

/** GitHub contribution graph of the past year, one column per week. */
export default function ContributionCard({ contributions, lang }: Props) {
  const { total, levels } = contributions;
  const weeks = Math.ceil(levels.length / 7);
  const count = total.toLocaleString(lang);

  return (
    <div className="sm:w-[408px]">
      <p className="text-sm font-medium">Antonin Garrone</p>
      <p className="text-xs text-[var(--text-muted)]">
        GitHub ·{" "}
        {lang === "fr"
          ? `${count} contributions en un an`
          : `${count} contributions in the last year`}
      </p>
      <svg
        viewBox={`0 0 ${weeks * STEP - (STEP - CELL)} ${7 * STEP - (STEP - CELL)}`}
        className="mt-3 w-full"
      >
        {levels.map((level, day) => (
          <rect
            key={day}
            x={Math.floor(day / 7) * STEP}
            y={(day % 7) * STEP}
            width={CELL}
            height={CELL}
            rx={2}
            fill={`var(--contribution-${level})`}
          />
        ))}
      </svg>
    </div>
  );
}
