import { ui, type Lang } from "@/content/i18n";

/** Small label for what is going on now. */
export default function CurrentTag({ lang }: { lang: Lang }) {
  return (
    <span className="ml-1 inline-block rounded-full border border-[var(--border)] px-2 align-[1px] text-xs leading-[18px] text-[var(--text-muted)]">
      {ui[lang].current}
    </span>
  );
}
