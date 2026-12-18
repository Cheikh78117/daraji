# Sall Educa

Site web pour partager des ressources éducatives : **documents**, **images**, **vidéos** et **textes**, classés par matière et par niveau, avec recherche, filtres et mode sombre.

Construit avec [Astro](https://astro.build) : le site est entièrement statique, rapide, et publié gratuitement sur GitHub Pages.

## Lancer le site sur son ordinateur

Il faut [Node.js](https://nodejs.org) 22 ou plus récent.

```bash
npm install
npm run dev
```

Ouvrez ensuite http://localhost:4321/

## Ajouter une ressource

Chaque ressource est un petit fichier `.md` dans `src/content/ressources/`. Le nom du fichier devient l'adresse de la page (ex. `fractions.md` → `/ressources/fractions/`).

1. Si la ressource a un fichier (PDF, image, vidéo .mp4), placez-le dans `public/fichiers/`.
2. Créez le fichier `.md` avec cet en-tête :

```markdown
---
titre: Les fractions
description: Une phrase qui résume la ressource.
type: document          # document, image, video ou texte
matiere: Mathématiques
niveau: Primaire        # Primaire, Collège, Lycée, Supérieur ou Tous niveaux
date: 2026-12-18
auteur: Votre nom       # facultatif
fichier: fractions.pdf  # facultatif : nom du fichier dans public/fichiers/
video: https://www.youtube.com/watch?v=XXXXXXXXXXX  # facultatif : YouTube ou Vimeo
tags: [calcul, CM1]     # facultatif
---

Le texte de la ressource, en Markdown (titres avec ##, **gras**, listes…).
```

Selon le type :

| Type | Ce qu'il faut renseigner |
|------|--------------------------|
| `texte` | Le texte sous l'en-tête |
| `document` | `fichier:` (un PDF s'affiche directement dans la page) |
| `image` | `fichier:` (PNG, JPG, SVG, WebP) |
| `video` | `video:` (lien YouTube ou Vimeo, recommandé) ou `fichier:` (.mp4 court) |

Un texte peut toujours être ajouté sous l'en-tête, quel que soit le type. Les nouvelles matières apparaissent automatiquement dans les filtres.

> Conseil : hébergez les vidéos longues sur YouTube plutôt que dans le dépôt, et ne publiez que des ressources dont vous avez les droits.

## Publication

À chaque modification de la branche `main`, GitHub publie le site automatiquement (`.github/workflows/deploy.yml`).
Réglage à faire une seule fois : **Settings → Pages → Source : GitHub Actions**.

Le site est publié sur **https://sall-educa.sn**. Le domaine est déclaré dans **Settings → Pages → Custom domain**, et ses enregistrements DNS pointent vers GitHub Pages.

## Organisation

```
public/fichiers/            fichiers des ressources (PDF, images, vidéos)
src/content/ressources/     une fiche .md par ressource
src/content.config.ts       liste des champs, types et niveaux
src/pages/                  pages du site (accueil, catalogue, ressource, à propos)
src/layouts/Base.astro      en-tête, pied de page, mode sombre
src/styles/global.css       couleurs et mise en page
```
