import ContributionCard from "@/components/ContributionCard";
import CurrentTag from "@/components/CurrentTag";
import GlidingList from "@/components/GlidingList";
import Logo from "@/components/Logo";
import PostCard from "@/components/PostCard";
import PreviewLink from "@/components/PreviewLink";
import RowLink from "@/components/RowLink";
import type { HomeItem } from "@/content/home";
import type { Lang } from "@/content/i18n";
import { getContributions } from "@/lib/contributions";

type Props = {
  title: string;
  items: HomeItem[];
  lang: Lang;
};

export default function HomeSection({ title, items, lang }: Props) {
  return (
    <section>
      <h2 className="mb-1 font-medium">{title}</h2>
      <GlidingList>
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.title.fr}>
              <Row item={item} lang={lang} />
            </li>
          ))}
        </ul>
      </GlidingList>
    </section>
  );
}

async function Row({ item, lang }: { item: HomeItem; lang: Lang }) {
  const content = <RowContent item={item} lang={lang} />;
  if (!item.url) return <div className="py-2">{content}</div>;

  const card = await getCard(item, lang);
  return card ? (
    <PreviewLink href={item.url} card={card} className="py-2">
      {content}
    </PreviewLink>
  ) : (
    <RowLink href={item.url} className="py-2">
      {content}
    </RowLink>
  );
}

async function getCard(item: HomeItem, lang: Lang) {
  if (item.post) return <PostCard post={item.post} lang={lang} />;
  if (!item.contributionsOf) return null;

  const contributions = await getContributions(item.contributionsOf);
  return (
    contributions && (
      <ContributionCard contributions={contributions} lang={lang} />
    )
  );
}

function RowContent({ item, lang }: { item: HomeItem; lang: Lang }) {
  return (
    <>
      <div className="flex items-baseline gap-3">
        {item.logo && <Logo src={`/logos/${item.logo}`} />}
        <span className="min-w-0 flex-1">
          {item.title[lang]}
          {item.description && (
            <span className="text-[var(--text-muted)]">
              {" "}
              {item.description[lang]}
            </span>
          )}
          {item.isCurrent && (
            <>
              {" "}
              <CurrentTag lang={lang} />
            </>
          )}
        </span>
        {item.year && (
          <span className="shrink-0 self-start text-xs leading-[22px] text-[var(--text-muted)]">
            {item.year}
          </span>
        )}
      </div>
      {item.details && (
        <p className="mt-1 text-[var(--text-muted)]">{item.details[lang]}</p>
      )}
    </>
  );
}
