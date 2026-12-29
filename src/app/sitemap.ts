import type { MetadataRoute } from "next";
import {
  pageAlternates,
  pagePath,
  pages,
  siteUrl,
  type Lang,
  type PageKey,
} from "@/content/i18n";

const langs: Lang[] = ["fr", "en"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return (Object.keys(pages) as PageKey[]).flatMap((page) => {
    const languages = Object.fromEntries(
      Object.entries(pageAlternates(page)).map(([lang, path]) => [
        lang,
        `${siteUrl}${path}`,
      ])
    );

    return langs.map((lang) => ({
      url: `${siteUrl}${pagePath(page, lang)}`,
      lastModified,
      changeFrequency: page === "home" ? ("weekly" as const) : ("monthly" as const),
      priority: page === "home" ? 1 : 0.8,
      alternates: { languages },
    }));
  });
}
