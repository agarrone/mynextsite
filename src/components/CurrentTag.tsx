import { ui, type Lang } from "@/content/i18n";

/*
 * The letters are not centred in their own box: these margins make up for it,
 * so that the space around the visible word is even.
 */
const centring: Record<Lang, string> = {
  fr: "pl-[7.7px] pr-[7.3px]",
  en: "pl-[7.4px] pr-[7.6px]",
};

/** Small label for what is going on now. */
export default function CurrentTag({ lang }: { lang: Lang }) {
  return (
    <span
      className={`current-tag ml-1 inline-block rounded-full border align-[1.5px] text-[12px] leading-[17px] ${centring[lang]}`}
    >
      <span className="inline-block -translate-y-[0.5px]">{ui[lang].current}</span>
    </span>
  );
}
