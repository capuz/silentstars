---
repo: "tcrouzet/NoMoreWordPress"
name: "NoMoreWordPress"
description: "From Obsidian to the Web with templates and tags."
readmeQualityOk: true
url: "https://github.com/tcrouzet/NoMoreWordPress"
homepage: "https://tcrouzet.com"
language: "Python"
languages: ["Python"]
languagePcts: [75]
topics: ["publishing"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2024-04-18T11:34:55Z"
lastCommitAt: "2026-12-29T18:02:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 55
maintainers: ["tcrouzet"]
openGraphImageUrl: "https://opengraph.githubassets.com/2c9e13cb5dd9d4475b0449653afbe5c96a4ecd4f0a2e57a9fe6c8dd9986874ef/tcrouzet/NoMoreWordPress"
---

# NoMoreWordPress

NoMoreWordPress génère un site statique à partir d’un vault de fichiers
Markdown. Le contenu est écrit dans Obsidian, la configuration est en YAML et
les templates produisent un export HTML autonome. Un même code peut générer
plusieurs sites : le nom passé à la commande sélectionne `sites/<site>.yml`.

## Hiérarchie du projet

```text
NoMoreWordPress/
├── tools/                 scripts Python de lecture, génération et sync
├── templates/<template>/  HTML Liquid, CSS, JavaScript et assets du site
├── sites/                 une configuration YAML par site
├── gen.sh                 activation du venv puis génération
└── sync_md.sh             synchronisation autonome du miroir Markdown
```

Le vault suit une hiérarchie année/mois pour les billets horodatés. Voici une
structure complète (tous les éléments sont facultatifs, sauf les fichiers que
vous utilisez réellement) :
