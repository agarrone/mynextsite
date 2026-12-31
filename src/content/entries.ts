import type { Localized } from "./i18n";

export type Entry = {
  year: number;
  /** Kept in the language of the article or talk. */
  title: string;
  url: string;
  /** File in public/logos. */
  logo: string;
};

/*
 * To add an article or a talk, add a block to the list below.
 * Years are grouped and sorted automatically; within a year, the order of
 * this file is kept.
 */

export const writingIntro: Localized = {
  fr: "Des articles et des études sur l’open data : son impact, sa qualité, sa découvrabilité et ses réutilisations.",
  en: "Articles and studies on open data: its impact, quality, discoverability and reuse.",
};

export const writing: Entry[] = [
  {
    year: 2026,
    title: "Measuring the impact of open data in France",
    url: "https://www.data.gouv.fr/datasets/etudes-impact-open-data?resource_id=289d1ade-1989-4926-a7c1-e014044c97ef",
    logo: "datagouv.png",
  },
  {
    year: 2023,
    title: "Geodata Discoverability",
    url: "https://hal.science/hal-04029894/",
    logo: "hal.png",
  },
  {
    year: 2023,
    title: "Measuring the impact of open data",
    url: "https://www.data.gouv.fr/datasets/etudes-impact-open-data/?resource_id=b647386b-b143-4fa3-891e-1ad9d31a19ab",
    logo: "datagouv.png",
  },
  {
    year: 2022,
    title: "La mesure de l'impact par l'usage",
    url: "https://www.data.gouv.fr/datasets/etudes-impact-open-data/?resource_id=ac231937-c25e-498b-bfd4-0eb9997ed6a5",
    logo: "datagouv.png",
  },
  {
    year: 2022,
    title: "Le service public des données de référence",
    url: "https://shs.cairn.info/revue-enjeux-numeriques-2022-2-page-39?lang=fr",
    logo: "cairn.png",
  },
  {
    year: 2020,
    title: "Gestion de crise et données ouvertes",
    url: "https://drive.google.com/file/d/1PmsonHh4g2wAnrkARDyd-IUg3ygCVUwa/view?usp=sharing",
    logo: "gestion-crise.png",
  },
  {
    year: 2020,
    title: "La découvrabilité des données ouvertes",
    url: "https://www.data.gouv.fr/posts/nos-reflexions-sur-la-decouvrabilite-des-donnees-ouvertes/",
    logo: "datagouv.png",
  },
  {
    year: 2020,
    title: "La qualité des données ouvertes",
    url: "https://www.data.gouv.fr/posts/nos-reflexions-sur-la-qualite-des-donnees/",
    logo: "datagouv.png",
  },
  {
    year: 2020,
    title: "Les réutilisations des données ouvertes",
    url: "https://www.data.gouv.fr/posts/nos-reflexions-sur-les-reutilisations-des-donnees-ouvertes/",
    logo: "datagouv.png",
  },
];

export const speakingIntro: Localized = {
  fr: "Des conférences, des tables rondes et des démos autour de l’open data et de data.gouv.fr.",
  en: "Talks, panels and demos about open data and data.gouv.fr.",
};

export const speaking: Entry[] = [
  {
    year: 2026,
    title: "Démo publique data.gouv.fr - Octobre 26",
    url: "https://www.youtube.com/watch?v=aw8CE1La4CA",
    logo: "datagouv.png",
  },
  {
    year: 2026,
    title: "Comment les initiatives de l'État peuvent soutenir la montée en capacité des collectivités en matière de données ?",
    url: "https://www.interconnectes.com/e/journee-expert-data-paris-2026/session/cd7f69ff-90cf-f011-8195-0022487f0371/table-ronde-comment-les-initiatives-de-l-etat-peuvent-soutenir-la-montee-en-capacite-des-collectivites-en-matiere-de-donnees-",
    logo: "interconnectes.png",
  },
  {
    year: 2026,
    title: "The Future of Open Data in the Era of AI",
    url: "https://youtu.be/djvNkntpo24?si=72eyjBnoNwOpXIRG&t=4620",
    logo: "future-open-data.png",
  },
  {
    year: 2026,
    title: "Démo publique data.gouv.fr - Février 26",
    url: "https://tube.numerique.gouv.fr/w/gm7H29BT6ohGHJZntkurrJ",
    logo: "datagouv.png",
  },
  {
    year: 2025,
    title: "Comment publier des données sur data.gouv.fr ?",
    url: "https://www.youtube.com/watch?v=ieXHe2Fmq_k&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-&index=8",
    logo: "datagouv.png",
  },
  {
    year: 2025,
    title: "Démo publique data.gouv.fr - Juin 25",
    url: "https://www.youtube.com/watch?v=JHhFJBBfG2I&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-&index=12",
    logo: "datagouv.png",
  },
  {
    year: 2025,
    title: "Foire aux questions de data.gouv.fr",
    url: "https://www.youtube.com/watch?v=9cWum1ckfFw&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-&index=9",
    logo: "datagouv.png",
  },
  {
    year: 2025,
    title: "Journée du SSPHub",
    url: "https://ssphub.netlify.app/talk/2025-12-01-network-day/",
    logo: "insee.svg",
  },
  {
    year: 2025,
    title: "Quel est l’impact de l’open data ?",
    url: "https://www.youtube.com/watch?v=6v8wsvZy-I4&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-&index=7",
    logo: "datagouv.png",
  },
  {
    year: 2025,
    title: "Rentrée de data.gouv.fr",
    url: "https://www.youtube.com/watch?v=RPHAItYshmE&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-&index=10",
    logo: "datagouv.png",
  },
  {
    year: 2024,
    title: "#OpenDataDay - les faits d'hiver de l'open data",
    url: "https://odoo.datactivist.coop/event/opendataday-les-faits-d-hiver-de-l-open-data-2024-03-07-3/register",
    logo: "datactivist.png",
  },
  {
    year: 2024,
    title: "Démo publique data.gouv.fr - novembre 24",
    url: "https://www.youtube.com/watch?v=SGqajTH9FDU&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-&index=13",
    logo: "datagouv.png",
  },
  {
    year: 2022,
    title: "Measuring open data Impact in Europe",
    url: "https://www.youtube.com/watch?v=Cp7-qSNLR1U&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-&index=14",
    logo: "eu-publications.png",
  },
  {
    year: 2022,
    title: "Quelles perspectives nationales sur l’open data ?",
    url: "https://acteurspublics.fr/webtv/emissions/le-mois-de-linnovation-publique/quelles-perspectives-nationales-sur-l-open-data/",
    logo: "acteurs-publics.png",
  },
  {
    year: 2021,
    title: "Data Talk: Insights into data.gouv.fr",
    url: "https://www.youtube.com/watch?v=lcNCRXpONCU&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-",
    logo: "data-talk.png",
  },
  {
    year: 2021,
    title: "L’open data au service de la gestion de crise, WADay 2021",
    url: "https://www.webassoc.org/events/waday-2021/",
    logo: "webassoc.png",
  },
  {
    year: 2020,
    title: "Building a User-Centred Open Data Portal",
    url: "https://www.youtube.com/watch?v=qN_2vCsS-tU&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-&index=5",
    logo: "eu-publications.png",
  },
  {
    year: 2020,
    title: "Data Demand and Re-use in the Public Sector",
    url: "https://www.youtube.com/watch?v=uTd7Ti0aQNA&list=PLSozU3bOTkCokwlHuu3vtA9Od03w9Xas-&index=4",
    logo: "eu-publications.png",
  },
  {
    year: 2019,
    title: "Sharing & Reuse Conference",
    url: "https://youtu.be/CPX1ZBWwGRc?si=5hpGBDTTsdvuGPJa&t=2604",
    logo: "sharing-reuse.png",
  },
];

export const teachingTitle: Localized = { fr: "Enseignement", en: "Teaching" };

export const teachingIntro: Localized = {
  fr: "J’ai eu la chance d’intervenir dans ces universités.",
  en: "I have had the chance to teach at these universities.",
};

export const teaching: Entry[] = [
  {
    year: 2020,
    title: "Sciences Po Lille",
    url: "https://www.sciencespo-lille.eu/",
    logo: "sciencespo-lille.png",
  },
  {
    year: 2020,
    title: "Sorbonne Université",
    url: "https://www.sorbonne-universite.fr/",
    logo: "sorbonne.png",
  },
];
