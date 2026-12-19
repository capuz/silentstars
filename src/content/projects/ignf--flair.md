---
repo: "IGNF/FLAIR"
name: "FLAIR"
description: "AI Challenges on Remote Sensing"
readmeQualityOk: true
url: "https://github.com/IGNF/FLAIR"
language: "SCSS"
languages: ["SCSS", "HTML"]
languagePcts: [74, 26]
stars: 8
forks: 0
openIssues: 0
closedIssues: 1
watchers: 7
contributors: 11
recentReleases: 0
createdAt: "2023-03-20T10:28:08Z"
lastCommitAt: "2026-12-19T16:49:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 46
maintainers: ["agarioud"]
openGraphImageUrl: "https://opengraph.githubassets.com/704fcceeaeaf52bc58a3cb4e23c8ce8e9f646907e574f9c8f17aee56c5a6fe06/IGNF/FLAIR"
---

# FLAIR · IGN

[English](https://ignf.github.io/FLAIR/) · [Français](https://ignf.github.io/FLAIR/index_fr.html)

FLAIR rassemble les jeux de données, modèles, codes et publications de l’IGN pour la cartographie de l’occupation du sol. Le site présente FLAIR-HUB et ses extensions, ainsi que les défis FLAIR #1 et FLAIR #2.

## Consulter le site

Ouvrir `index.html` en anglais ou `index_fr.html` en français. Les visualisations fonctionnent hors ligne. Les liens externes nécessitent une connexion.

Le site est statique. GitHub Pages peut servir la racine de la branche `main` avec `.nojekyll`. Les chemins sont relatifs pour fonctionner sous `/FLAIR/`. La redirection `flairhub.html` préserve les anciens liens.

## Modifier le site

Les pages HTML sont déjà générées. Modifier les sources de `_src/` puis lancer les commandes suivantes à la racine pour mettre à jour les douze pages en français et en anglais.

```sh
python -m pip install "Jinja2>=3.1,<4"
python _src/build.py
```

- `base.html` contient la navigation, le pied de page et les éléments communs.
- `home.html`, `explore.html` et `models.html` composent l’accueil.
