import { ui, type Lang } from "@/content/i18n";

/** Small label for what is going on now. */
export default function CurrentTag({ lang }: { lang: Lang }) {
  return (
    <span className="ml-1 inline-block rounded-full bg-[color-mix(in_srgb,var(--text-primary)_7%,transparent)] px-2 py-px align-[1px] text-xs leading-[18px] text-[var(--text-muted)]">
      {ui[lang].current}
    </span>
  );
}
