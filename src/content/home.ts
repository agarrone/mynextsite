import type { Localized } from "./i18n";

export type Post = {
  network: "linkedin" | "x";
  /** Day of publication, as YYYY-MM-DD. */
  date: string;
  /** Beginning of the post, as published. */
  text: string;
  /** File in public. */
  image?: string;
  /** Figures read on the post on 2026-12-29, not updated automatically. */
  stats: Partial<
    Record<"likes" | "comments" | "reposts" | "bookmarks" | "views", number>
  >;
};

export type HomeItem = {
  title: Localized;
  description?: Localized;
  /** Longer text, on its own lines below the title. */
  details?: Localized;
  url?: string;
  year?: number;
  /** File in public/logos. */
  logo?: string;
  /** Shows the "Current" tag. */
  isCurrent?: boolean;
  /** Post behind the link, shown as a card on hover. */
  post?: Post;
  /** GitHub user whose contribution graph is shown as a card on hover. */
  contributionsOf?: string;
};

/** The first "data.gouv.fr" becomes a link on the home page. */
export const bio: Localized = {
  fr: "Product manager et product designer chez data.gouv.fr, curieux, touche-à-tout, avec un faible pour l’open data et l’open source.",
  en: "Product manager and product designer at data.gouv.fr, curious about most things, with a soft spot for open data and open source.",
};

export const currentTitle: Localized = {
  fr: "En ce moment",
  en: "Currently working on",
};

export const current: HomeItem[] = [
  {
    title: {
      fr: "L’assistant IA de data.gouv.fr",
      en: "The data.gouv.fr AI assistant",
    },
    details: {
      fr: "Un assistant pour explorer les données ouvertes : on pose sa question en français, il interroge les données et répond avec du texte, un tableau, un graphique ou une carte.",
      en: "An assistant for exploring open data: ask a question in French, and it queries the data and answers with text, a table, a chart or a map.",
    },
    url: "https://github.com/agarrone",
    contributionsOf: "agarrone",
    isCurrent: true,
  },
];

export const proudTitle: Localized = {
  fr: "Quelques fiertés",
  en: "Some of the things I’m proud of",
};

export const proud: HomeItem[] = [
  {
    title: {
      fr: "Le serveur MCP de data.gouv.fr",
      en: "The data.gouv.fr MCP server",
    },
    description: {
      fr: "Interroger l’open data depuis une IA",
      en: "Query open data from an AI",
    },
    url: "https://x.com/antonin_garrone/status/2026966026802356563",
    year: 2026,
    post: {
      network: "x",
      date: "2026-02-26",
      text: "Les données disponibles sur data.gouv.fr sont désormais interrogeables via un serveur MCP dédié en experimentation, vos retours sont bienvenus !",
      image: "/posts/mcp.jpg",
      stats: {
        comments: 111,
        reposts: 478,
        likes: 2268,
        bookmarks: 1772,
        views: 616214,
      },
    },
  },
  {
    title: {
      fr: "L’explorateur de données de data.gouv.fr",
      en: "The data.gouv.fr data explorer",
    },
    description: {
      fr: "Explorer les données ouvertes",
      en: "Explore open data",
    },
    url: "https://x.com/antonin_garrone/status/1585653754925293569",
    year: 2022,
    post: {
      network: "x",
      date: "2022-10-27",
      text: "Nous avons récemment mis en ligne explore.data.gouv.fr, un nouvel outil pour explorer les données en open data.\n\nCe dernier est plein de surprise ⬇️",
      stats: {
        comments: 27,
        reposts: 496,
        likes: 2025,
        bookmarks: 720,
      },
    },
  },
  {
    title: { fr: "La France 1re de l’OCDE", en: "France ranked 1st in the OECD" },
    description: {
      fr: "Classement OURdata sur l’open data, une première",
      en: "OURdata open data index, a first",
    },
    url: "https://www.linkedin.com/posts/antonin-garrone-8272bb154_tr%C3%A8s-fier-de-vous-partager-que-la-france-share-7429477430362275840-W2Hi/",
    year: 2026,
    post: {
      network: "linkedin",
      date: "2026-02-17",
      text: "Très fier de vous partager que la France est classée à la 1ère place en matière d’open data au sein de l’OCDE 😌",
      stats: { likes: 191, comments: 5 },
    },
  },
  {
    title: { fr: "La France 1re en Europe", en: "France ranked 1st in Europe" },
    description: {
      fr: "Open Data Maturity, 6e année de suite",
      en: "Open Data Maturity, 6th year running",
    },
    url: "https://www.linkedin.com/posts/antonin-garrone-8272bb154_pour-la-6%E1%B5%89-ann%C3%A9e-cons%C3%A9cutive-la-france-se-share-7539724814417256448-7RPn/",
    year: 2026,
    post: {
      network: "linkedin",
      date: "2026-12-18",
      text: "Pour la 6ᵉ année consécutive, la France se classe 1ʳᵉ en Europe à l’Open Data Maturity de la Commission européenne, toujours avec un score de 100 % 🎉",
      image: "/posts/open-data-maturity.jpg",
      stats: { likes: 89, comments: 5 },
    },
  },
];
