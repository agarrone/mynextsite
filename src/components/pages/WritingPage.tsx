import EntryList from "@/components/EntryList";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { writing, writingIntro } from "@/content/entries";
import { pages, type Lang } from "@/content/i18n";

export default function WritingPage({ lang }: { lang: Lang }) {
  return (
    <PageShell>
      <div>
        <Reveal order={0}>
          <h1 className="text-base font-medium">
            {pages.writing.name[lang]}
          </h1>
        </Reveal>
        <Reveal order={1} className="mt-3">
          <p className="text-[var(--text-muted)]">{writingIntro[lang]}</p>
        </Reveal>
        <Reveal order={2} className="mt-5">
          <EntryList entries={writing} />
        </Reveal>
      </div>
    </PageShell>
  );
}
