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
  fr: "Depuis 2019, je travaille à l’ouverture des données publiques, d’abord auprès des administrations, puis au pilotage produit de data.gouv.fr.",
  en: "Since 2019, I have worked on open public data, first with public administrations, then on product management for data.gouv.fr.",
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
    role: { fr: "Responsable produit", en: "Product Manager" },
    date: { fr: "Depuis 2024", en: "Since 2024" },
    description: {
      fr: "Au pôle ouverture des données publiques, pilotage produit avec l’équipe de data.gouv.fr et des outils qui l’entourent : l’explorateur de données, schema.data.gouv.fr et ouverture.data.gouv.fr. Nous partons des besoins des usagers pour choisir les priorités, et nous suivons l’impact. Je participe aussi à la mise en cohérence des produits données de la DINUM.",
      en: "In the open public data unit, product management with the team for data.gouv.fr and the tools around it: the data explorer, schema.data.gouv.fr and ouverture.data.gouv.fr. We start from users’ needs to set priorities, and we track impact. I also help make data products more consistent across DINUM, the French government’s digital directorate.",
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
      fr: "Préparation de la feuille de route et des priorités avec l’équipe. Je faisais aussi le lien avec les usagers, pour recueillir leurs besoins et suivre leur expérience.",
      en: "Preparing the roadmap and priorities with the team. I was also the link with users, gathering their needs and following their experience.",
    },
    image: "/work/dinum.png",
  },
  {
    company: "Etalab",
    companyHref: "https://www.data.gouv.fr/",
    role: same("Data Editor"),
    date: same("2020 - 2022"),
    description: {
      fr: "Stratégie éditoriale de data.gouv.fr, et travaux pour mesurer l’usage et l’impact de l’open data.",
      en: "Editorial strategy for data.gouv.fr, and work to measure the use and impact of open data.",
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
    date: same("2019 - 2020"),
    description: {
      fr: "Accompagnement des administrations dans l’ouverture de leurs données, sur les questions juridiques, techniques et d’organisation.",
      en: "Supporting public administrations as they opened their data, on legal, technical and organisational questions.",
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
      fr: "Recherche de partenaires en France et à l’international, et échanges avec eux. Leurs retours aidaient à choisir les priorités.",
      en: "Looking for partners in France and abroad, and talking with them. Their feedback helped set priorities.",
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
      fr: "Au département numérique, étude des enjeux, des opportunités et des risques pour aider l’agence à se positionner.",
      en: "In the digital department, studying the challenges, opportunities and risks to help the agency define its position.",
    },
    image: "/work/afd.png",
  },
];
