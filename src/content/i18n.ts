import type { Metadata } from "next";

export type Lang = "fr" | "en";

/** A text written in both languages. */
export type Localized = Record<Lang, string>;

export type PageKey = "home" | "writing" | "speaking" | "work";

export const siteUrl = "https://agarrone.fr";

/** French lives at the root of the site, English under /en. */
export const pagePath = (page: PageKey, lang: Lang) => {
  const slug = page === "home" ? "" : `/${page}`;
  return lang === "fr" ? slug || "/" : `/en${slug}`;
};

/** The whole site as plain text, for AIs. */
export const llmsPath = (lang: Lang) =>
  lang === "fr" ? "/llms.txt" : "/en/llms.txt";

export const ui = {
  fr: {
    home: "Accueil",
    current: "Actuel",
    nav: "Navigation principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    switchTitle: "Read this page in English",
    themeToggle: "Changer de thème",
    soundToggle: "Sons",
    frog: "Grenouille interactive",
    pdfDownload: "Télécharger le PDF",
    pdfClose: "Fermer le PDF",
    pdfError: "Le PDF ne s’affiche pas ici.",
    pdfOpenElsewhere: "L’ouvrir sur Google Drive",
  },
  en: {
    home: "Home",
    current: "Current",
    nav: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchTitle: "Lire cette page en français",
    themeToggle: "Toggle dark mode",
    soundToggle: "Sounds",
    frog: "Interactive frog",
    pdfDownload: "Download the PDF",
    pdfClose: "Close the PDF",
    pdfError: "The PDF can’t be displayed here.",
    pdfOpenElsewhere: "Open it on Google Drive",
  },
} as const;

export const pages: Record<
  PageKey,
  { name: Localized; title: Localized; description: Localized }
> = {
  home: {
    name: { fr: "Antonin Garrone", en: "Antonin Garrone" },
    title: {
      fr: "Antonin Garrone | Product manager et product designer",
      en: "Antonin Garrone | Product Manager & Product Designer",
    },
    description: {
      fr: "Antonin Garrone, product manager et product designer à Paris, travaille avec l’équipe de data.gouv.fr, la plateforme de données publiques.",
      en: "Antonin Garrone is a product manager and product designer in Paris, working with the team behind data.gouv.fr, the French public data platform.",
    },
  },
  writing: {
    name: { fr: "Écrits", en: "Writing" },
    title: { fr: "Écrits | Antonin Garrone", en: "Writing | Antonin Garrone" },
    description: {
      fr: "Articles et réflexions d’Antonin Garrone sur l’open data et les services publics numériques.",
      en: "Articles, essays, and notes by Antonin Garrone on product management, public interest technology, and open data.",
    },
  },
  speaking: {
    name: { fr: "Interventions", en: "Speaking" },
    title: {
      fr: "Interventions | Antonin Garrone",
      en: "Speaking | Antonin Garrone",
    },
    description: {
      fr: "Conférences, tables rondes et cours d’Antonin Garrone sur le produit, les services publics numériques et l’open data.",
      en: "Talks, lectures, and speaking engagements by Antonin Garrone on product, public digital services, and open data.",
    },
  },
  work: {
    name: { fr: "Parcours", en: "Work" },
    title: { fr: "Parcours | Antonin Garrone", en: "Work | Antonin Garrone" },
    description: {
      fr: "Parcours professionnel d’Antonin Garrone : DINUM, data.gouv.fr, Etalab, OpenFisca et Agence Française de Développement.",
      en: "Work experience of Antonin Garrone across DINUM, data.gouv.fr, Etalab, OpenFisca, and the Agence Française de Développement.",
    },
  },
};

/** Shared by every page; each page adds its own title and description. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: "/frog/Favicon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/frog/Favicon.png",
    apple: "/frog/Favicon.png",
  },
};

export const pageAlternates = (page: PageKey) => ({
  fr: pagePath(page, "fr"),
  en: pagePath(page, "en"),
  "x-default": pagePath(page, "fr"),
});

export const pageMetadata = (page: PageKey, lang: Lang): Metadata => {
  const title = pages[page].title[lang];
  const description = pages[page].description[lang];
  const url = pagePath(page, lang);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: pageAlternates(page),
      types: { "text/plain": llmsPath(lang) },
    },
    openGraph: {
      title,
      description,
      url,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      images: ["/og.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
};
