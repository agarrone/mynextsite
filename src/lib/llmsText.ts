import { contacts } from "@/content/contacts";
import {
  speaking,
  speakingIntro,
  teaching,
  teachingIntro,
  teachingTitle,
  writing,
  writingIntro,
  type Entry,
} from "@/content/entries";
import {
  bio,
  current,
  currentTitle,
  proud,
  proudTitle,
  type HomeItem,
} from "@/content/home";
import {
  llmsPath,
  pagePath,
  pages,
  siteUrl,
  type Lang,
  type Localized,
} from "@/content/i18n";
import { resumeFile, workIntro, workItems } from "@/content/work";

const contactTitle: Localized = { fr: "Contact", en: "Contact" };
const resumeTitle: Localized = { fr: "CV en PDF", en: "Résumé (PDF, in French)" };
const siteTitle: Localized = { fr: "Pages du site", en: "Pages of the site" };
const otherVersion: Localized = {
  fr: "This text in English",
  en: "Ce texte en français",
};

/** The whole site as Markdown, for AIs, built from the files of src/content. */
export function llmsText(lang: Lang) {
  const other: Lang = lang === "fr" ? "en" : "fr";
  const colon = lang === "fr" ? " : " : ": ";
  const link = (text: string, url?: string) => (url ? `[${text}](${url})` : text);
  const section = (title: string, lines: string[], intro?: string) =>
    [`## ${title}`, intro, lines.map((line) => `- ${line}`).join("\n")]
      .filter(Boolean)
      .join("\n\n");

  const homeItem = ({ title, description, details, url, year }: HomeItem) => {
    const text = details ?? description;
    return (
      link(title[lang], url) +
      (year ? ` (${year})` : "") +
      (text ? colon + text[lang] : "")
    );
  };
  const entries = (list: Entry[]) =>
    [...list]
      .sort((a, b) => b.year - a.year)
      .map(({ title, url, year }) => `${link(title, url)} (${year})`);

  return (
    [
      "# Antonin Garrone",
      `> ${bio[lang]}`,
      section(currentTitle[lang], current.map(homeItem)),
      section(proudTitle[lang], proud.map(homeItem)),
      section(
        pages.work.name[lang],
        [
          ...workItems.map(
            ({ company, companyHref, role, date, description }) =>
              `${role[lang]}, ${link(company, companyHref)} (${date[lang]})${colon}${description[lang]}`,
          ),
          link(resumeTitle[lang], siteUrl + resumeFile),
        ],
        workIntro[lang],
      ),
      section(pages.writing.name[lang], entries(writing), writingIntro[lang]),
      section(pages.speaking.name[lang], entries(speaking), speakingIntro[lang]),
      section(teachingTitle[lang], entries(teaching), teachingIntro[lang]),
      section(
        contactTitle[lang],
        contacts.map(({ name, href }) => link(name[lang], href)),
      ),
      section(siteTitle[lang], [
        ...(["home", "work", "writing", "speaking"] as const).map((page) =>
          link(
            page === "home" ? siteUrl.replace("https://", "") : pages[page].name[lang],
            siteUrl + pagePath(page, lang),
          ),
        ),
        link(otherVersion[lang], siteUrl + llmsPath(other)),
      ]),
    ].join("\n\n") + "\n"
  );
}

export const llmsResponse = (lang: Lang) =>
  new Response(llmsText(lang), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
