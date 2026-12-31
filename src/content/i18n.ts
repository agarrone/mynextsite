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
      fr: "Product manager et product designer, curieux, touche-à-tout, avec un faible pour l’open data et l’open source.",
      en: "Product manager and product designer, curious about most things, with a soft spot for open data and open source.",
    },
  },
  writing: {
    name: { fr: "Écrits", en: "Writing" },
    title: { fr: "Écrits | Antonin Garrone", en: "Writing | Antonin Garrone" },
    description: {
      fr: "Quelques écrits sur l’open data dont j’ai retrouvé la trace en ligne.",
      en: "Some pieces on open data I could find online.",
    },
  },
  speaking: {
    name: { fr: "Interventions", en: "Speaking" },
    title: {
      fr: "Interventions | Antonin Garrone",
      en: "Speaking | Antonin Garrone",
    },
    description: {
      fr: "Quelques interventions sur l’open data dont j’ai retrouvé la trace en ligne.",
      en: "Some talks on open data I could find online.",
    },
  },
  work: {
    name: { fr: "Parcours", en: "Work" },
    title: { fr: "Parcours | Antonin Garrone", en: "Work | Antonin Garrone" },
    description: {
      fr: "Mon parcours dans l’ouverture des données publiques, depuis 2019.",
      en: "My work on open public data, since 2019.",
    },
  },
};

/** Describes public/og.png, the image shown when a page is shared. */
const shareImageAlt: Localized = {
  fr: "Une grenouille verte en pixels, assise",
  en: "A sitting green pixel-art frog",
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
  const images = [
    { url: "/og.png", width: 1200, height: 630, alt: shareImageAlt[lang] },
  ];

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: pageAlternates(page),
      types: { "text/plain": llmsPath(lang) },
    },
    openGraph: {
      type: "website",
      siteName: "Antonin Garrone",
      title,
      description,
      url,
      locale: lang === "fr" ? "fr_FR" : "en_US",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
};
