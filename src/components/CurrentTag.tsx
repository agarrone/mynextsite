import { ui, type Lang } from "@/content/i18n";

/*
 * The letters are not centred in their own box: these margins make up for it,
 * so that the space around the visible word is even.
 */
const centring: Record<Lang, string> = {
  fr: "pl-[9.6px] pr-[8.4px]",
  en: "pl-[8.7px] pr-[9.3px]",
};

/** Small label for what is going on now. */
export default function CurrentTag({ lang }: { lang: Lang }) {
  return (
    <span
      className={`current-tag ml-1 inline-block rounded-full border py-px align-[1px] text-xs leading-[18px] ${centring[lang]}`}
    >
      <span className="inline-block -translate-y-[0.5px]">{ui[lang].current}</span>
    </span>
  );
}
