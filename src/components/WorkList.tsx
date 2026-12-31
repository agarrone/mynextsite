import CurrentTag from "@/components/CurrentTag";
import GlidingList from "@/components/GlidingList";
import Logo from "@/components/Logo";
import RowLink from "@/components/RowLink";
import type { Lang } from "@/content/i18n";
import { workItems } from "@/content/work";

export default function WorkList({ lang }: { lang: Lang }) {
  return (
    <GlidingList>
      <ul className="flex flex-col">
        {workItems.map((item) => (
          <li key={`${item.company}-${item.role.fr}`}>
            <RowLink href={item.companyHref} className="py-2.5">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  {item.role[lang]}
                  {item.isCurrent && <> <CurrentTag lang={lang} /></>}
                </div>
                <span className="shrink-0 text-xs leading-[22px] text-[var(--text-muted)]">
                  {item.date[lang]}
                </span>
              </div>
              <div className="mt-0.5 flex items-start gap-2 text-[var(--text-muted)]">
                <Logo src={item.image} />
                {item.company}
              </div>
              <p className="mt-1 text-[var(--text-muted)]">
                {item.description[lang]}
              </p>
            </RowLink>
          </li>
        ))}
      </ul>
    </GlidingList>
  );
}
