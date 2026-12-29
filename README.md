# agarrone.fr

Site personnel d'Antonin Garrone, en français (`/`) et en anglais (`/en`). Construit avec [Next.js](https://nextjs.org).

## Modifier le contenu

Tout le contenu est dans `src/content` :

- `entries.ts` : écrits, interventions et enseignement. Pour ajouter une entrée, copier un bloc existant et le modifier.
- `work.ts` : parcours professionnel.
- `i18n.ts` : noms des pages, titres et descriptions pour les moteurs de recherche.

Le CV affiché par le bouton PDF de la page Parcours est `public/cv-antonin-garrone.pdf` : remplacer ce fichier suffit à le mettre à jour.

Les logos des écrits et interventions sont dans `public/logos`. Les liens de contact sont dans `src/content/contacts.ts` et la présentation de l'accueil dans `src/components/pages/HomePage.tsx`, et ses sections « En ce moment » et « Quelques fiertés » dans `src/content/home.ts`.

## Développer

```bash
pnpm install
pnpm dev
```

Le site est alors disponible sur [http://localhost:3000](http://localhost:3000).
