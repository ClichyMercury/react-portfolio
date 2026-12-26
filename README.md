<div align="center">
  <img src="public/icon-512.png" alt="Logo gs.dev" height="88" />

  # gs.dev

  **Mon portfolio : projets, études de cas et CV, en français et en anglais.**

  [Voir le site](https://gsdot.dev) · [Projets](https://gsdot.dev/projets) · [CV](https://gsdot.dev/cv)

  ![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
  ![Framer Motion](https://img.shields.io/badge/Framer_Motion-222222?style=flat-square&logo=framer&logoColor=white)
</div>

<p align="center">
  <img src="docs/captures/accueil.webp" alt="Page d'accueil" width="49%" />
  <img src="docs/captures/projets.webp" alt="Page des projets" width="49%" />
  <img src="docs/captures/a-propos.webp" alt="Page à propos" width="49%" />
  <img src="docs/captures/serveurs.webp" alt="Page des études de cas : les API derrière les projets" width="49%" />
</p>

## Ce qu'on y trouve

- **Projets** : applications mobiles, sites et back-offices, avec filtres et captures.
- **Études de cas** : l'architecture et les choix techniques, sans exposer le code des clients.
- **CV** : une version imprimable, générée à partir des données du site.
- **Télémétrie** : l'activité Git par mois et par langage.
- **Anciennes versions** : les trois premières versions du site restent consultables sur `/v1`, `/v2` et `/v3`.

## Choix techniques

- **Pages pré-générées** : chaque page est rendue en HTML au moment du build, avec ses balises SEO, puis React prend le relais.
- **Deux langues** : chaque page a une adresse en français et une en anglais, reliées par `hreflang`.
- **Déploiement** : Vercel publie la branche `main`. Un `Dockerfile` avec Nginx permet aussi de l'héberger ailleurs.

## Lancer le site

```sh
npm install
npm run dev
```

| Commande | Rôle |
|---|---|
| `npm run build:static` | Construit le site et génère les pages HTML dans `build/` |
| `npm run preview` | Sert le site construit |
| `npm run telemetry` | Recalcule l'activité Git à partir des dépôts présents sur ma machine |

## Organisation du code

```
src/
├── components/   Sections et pages
├── content/      Textes des pages de services
├── data/         Traductions des projets et télémétrie
└── i18n/         Langues, adresses et balises de chaque page
scripts/          Génération des pages, télémétrie, archives
public/           Images et anciennes versions
```

## Auteur

**Gaël Sassan**, développeur logiciel à Abidjan : [gsdot.dev/contact](https://gsdot.dev/contact)
