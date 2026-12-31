import { ui, type Lang } from "@/content/i18n";

/*
 * The letters are not centred in their own box: these margins make up for it,
 * so that the space around the visible word is even.
 */
const centring: Record<Lang, string> = {
  fr: "pl-[8.6px] pr-[7.4px]",
  en: "pl-[7.7px] pr-[8.3px]",
};

/** Small label for what is going on now. */
export default function CurrentTag({ lang }: { lang: Lang }) {
  return (
    <span
      className={`ml-1 inline-block rounded-full bg-[color-mix(in_srgb,var(--text-primary)_7%,transparent)] py-px align-[1px] text-xs leading-[18px] text-[var(--text-muted)] ${centring[lang]}`}
    >
      <span className="inline-block -translate-y-[0.5px]">{ui[lang].current}</span>
    </span>
  );
}
