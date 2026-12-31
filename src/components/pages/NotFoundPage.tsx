import Link from "next/link";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import {
  pagePath,
  pages,
  ui,
  type Lang,
  type Localized,
  type PageKey,
} from "@/content/i18n";

const title: Localized = { fr: "Page introuvable", en: "Page not found" };

const text: Localized = {
  fr: "Cette page n’existe pas, ou n’existe plus.",
  en: "This page doesn’t exist, or no longer does.",
};

const links: PageKey[] = ["home", "work", "writing", "speaking"];

export default function NotFoundPage({ lang }: { lang: Lang }) {
  return (
    <div lang={lang} data-not-found={lang}>
      <PageShell hasFrog>
        <Reveal order={0} className="flex flex-col gap-3">
          {/* Same size and place as the frog of the home page. */}
          <div className="h-20 pt-1">
            <img
              src="/404.png"
              alt=""
              className="-ml-[7px] h-[73px] w-[85px] max-w-none"
            />
          </div>
          <h1 className="text-base font-medium">{title[lang]}</h1>
        </Reveal>
        <Reveal order={1} className="mt-3 text-[var(--text-muted)]">
          <p>{text[lang]}</p>
        </Reveal>
        <Reveal order={2} className="mt-3">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {links.map((page) => (
              <li key={page}>
                <Link href={pagePath(page, lang)} className="hover:underline">
                  {page === "home" ? ui[lang].home : pages[page].name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </PageShell>
    </div>
  );
}
