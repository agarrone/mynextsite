import PageShell from "@/components/PageShell";
import PdfReader from "@/components/PdfReader";
import Reveal from "@/components/Reveal";
import WorkList from "@/components/WorkList";
import { pages, type Lang } from "@/content/i18n";
import { resumeFile, resumeUrl, workIntro } from "@/content/work";

export default function WorkPage({ lang }: { lang: Lang }) {
  return (
    <PageShell>
      <div>
        <Reveal order={0}>
          <h1 className="text-base font-medium">
            {pages.work.name[lang]}
          </h1>
        </Reveal>
        <Reveal order={1} className="mt-3 flex flex-col gap-3">
          <p className="text-[var(--text-muted)]">{workIntro[lang]}</p>
          <PdfReader file={resumeFile} fallbackUrl={resumeUrl} lang={lang} />
        </Reveal>
        <Reveal order={2} className="mt-5">
          <WorkList lang={lang} />
        </Reveal>
      </div>
    </PageShell>
  );
}
