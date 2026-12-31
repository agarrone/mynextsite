import GlidingList from "@/components/GlidingList";
import Logo from "@/components/Logo";
import RowLink from "@/components/RowLink";
import type { Entry } from "@/content/entries";

export default function EntryList({ entries }: { entries: Entry[] }) {
  const sorted = [...entries].sort((a, b) => b.year - a.year);

  return (
    <GlidingList>
      <ul className="flex flex-col">
        {sorted.map((entry) => (
          <li key={entry.url}>
            <RowLink href={entry.url} className="py-2.5">
              <div className="flex items-baseline gap-3">
                <Logo src={`/logos/${entry.logo}`} />
                <span className="min-w-0 flex-1">{entry.title}</span>
                <span className="shrink-0 self-start text-xs leading-[22px] text-[var(--text-muted)]">
                  {entry.year}
                </span>
              </div>
            </RowLink>
          </li>
        ))}
      </ul>
    </GlidingList>
  );
}
