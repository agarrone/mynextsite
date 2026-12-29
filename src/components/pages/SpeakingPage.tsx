import EntryList from "@/components/EntryList";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import {
  speaking,
  speakingIntro,
  teaching,
  teachingIntro,
  teachingTitle,
} from "@/content/entries";
import { pages, type Lang } from "@/content/i18n";

export default function SpeakingPage({ lang }: { lang: Lang }) {
  return (
    <PageShell>
      <div>
        <Reveal order={0}>
          <h1 className="text-base font-medium">
            {pages.speaking.name[lang]}
          </h1>
        </Reveal>
        <Reveal order={1} className="mt-3">
          <p className="text-[var(--text-muted)]">{speakingIntro[lang]}</p>
        </Reveal>
        <Reveal order={2} className="mt-5">
          <EntryList entries={speaking} />
        </Reveal>
        <Reveal order={3} className="mt-10">
          <h2 className="font-medium">{teachingTitle[lang]}</h2>
          <p className="mb-2 mt-3 text-[var(--text-muted)]">{teachingIntro[lang]}</p>
          <EntryList entries={teaching} />
        </Reveal>
      </div>
    </PageShell>
  );
}
