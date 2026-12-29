import type { Localized } from "./i18n";

export type WorkItem = {
  company: string;
  companyHref: string;
  role: Localized;
  date: Localized;
  description: Localized;
  image: string;
  /** Shows the "Current" tag. */
  isCurrent?: boolean;
};

const same = (text: string): Localized => ({ fr: text, en: text });

export const workIntro: Localized = {
  fr: "Je travaille à l’ouverture des données publiques, d’abord auprès des administrations, aujourd’hui sur le pilotage produit de data.gouv.fr.",
  en: "I work on open public data, first with public administrations and now on product management for data.gouv.fr.",
};

/** The résumé shown in the PDF reader: a file of the public folder. */
export const resumeFile = "/cv-antonin-garrone.pdf";

/** Offered when the file above cannot be displayed. */
export const resumeUrl =
  "https://drive.google.com/file/d/1IV_B-LKwwtt3maLDK1G2l9kSsxmphCQk/view?usp=sharing";

export const workItems: WorkItem[] = [
  {
    company: "DINUM",
    companyHref: "https://www.data.gouv.fr/products",
    role: { fr: "Responsable produit data", en: "Data Product Manager" },
    date: { fr: "Depuis 2024", en: "Since 2024" },
    description: {
      fr: "Pilotage produit de data.gouv.fr avec l’équipe, participation à la mise en cohérence des produits données de la DINUM et suivi de leur impact.",
      en: "Product management for data.gouv.fr with the team, helping to make data products more consistent across DINUM, the French government’s digital directorate, and tracking their impact.",
    },
    image: "/work/dinum.png",
    isCurrent: true,
  },
  {
    company: "data.gouv.fr",
    companyHref: "https://www.data.gouv.fr/",
    role: same("Product Owner"),
    date: same("2021 - 2024"),
    description: {
      fr: "Préparation de la feuille de route et des priorités avec l’équipe, écoute des besoins des usagers et suivi de leur expérience.",
      en: "Preparing the roadmap and priorities with the team, listening to users’ needs and following up on their experience.",
    },
    image: "/work/dinum.png",
  },
  {
    company: "Etalab",
    companyHref: "https://www.data.gouv.fr/",
    role: same("Data Editor"),
    date: same("2020 - 2022"),
    description: {
      fr: "Stratégie éditoriale de data.gouv.fr et travail sur la mesure de l’usage et de l’impact de l’open data.",
      en: "Editorial strategy for data.gouv.fr, and work on measuring the use and impact of open data.",
    },
    image: "/work/dinum.png",
  },
  {
    company: "Etalab",
    companyHref: "https://www.data.gouv.fr/",
    role: {
      fr: "Chargé de mission Open Data (alternance)",
      en: "Open Data Officer (apprenticeship)",
    },
    date: same("2020"),
    description: {
      fr: "Aide aux administrations dans leur démarche open data, sur les aspects juridiques, techniques et organisationnels.",
      en: "Helping public administrations with open data, on legal, technical and organisational matters.",
    },
    image: "/work/dinum.png",
  },
  {
    company: "OpenFisca",
    companyHref: "https://openfisca.org/fr/",
    role: {
      fr: "Business Developer (stage)",
      en: "Business Developer (internship)",
    },
    date: same("2019"),
    description: {
      fr: "Recherche de partenaires en France et à l’international, échanges avec eux et aide à la priorisation selon leurs retours.",
      en: "Looking for partners in France and abroad, talking with them and helping to set priorities based on their feedback.",
    },
    image: "/work/openfisca.png",
  },
  {
    company: "Agence Française de Développement",
    companyHref: "https://www.afd.fr/fr",
    role: {
      fr: "Chargé de projet e-gouvernement (stage)",
      en: "E-government Project Officer (internship)",
    },
    date: same("2018"),
    description: {
      fr: "Étude des enjeux, des opportunités et des risques pour aider l’agence à se positionner.",
      en: "Studying the challenges, opportunities and risks to help the agency define its position.",
    },
    image: "/work/afd.png",
  },
];
