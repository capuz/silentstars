---
repo: "betagouv/csplab"
name: "csplab"
description: "Accompagner le travail des employeurs de la fonction publique"
readmeQualityOk: true
url: "https://github.com/betagouv/csplab"
homepage: "https://beta.gouv.fr/startups/csplab.html"
language: "Python"
languages: ["Python"]
languagePcts: [71]
topics: ["hr", "public-administration"]
stars: 10
forks: 1
openIssues: 242
closedIssues: 909
watchers: 1
contributors: 15
recentReleases: 0
createdAt: "2025-09-10T14:34:51Z"
lastCommitAt: "2026-12-14T09:32:22Z"
lastReleaseAt: "2026-05-19T08:34:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 74
maintainers: ["AntoineAugusti", "ShallowRed", "amauryleproux"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb9e6c436c9635ee5cdbadf7d5eacf9b75ece3254ce83a81a52cd53acfd2949a/betagouv/csplab"
discussionCount: 0
---

# CSPLab

⚠️ Ce projet est en cours de développement. ⚠️

## Objectif du projet

Accompagner le travail des employeurs de la fonction publique.

Plus d'information sur la page dédiée à notre startup d'état 👉
https://beta.gouv.fr/startups/csplab.html

## 🏗️ Architecture

Le monorepo est organisé en services :

- **notebook** : Service Jupyter pour l'analyse et le prototypage

### Prérequis

- [mise](https://mise.jdx.dev/getting-started.html) : lanceur de tâches du repo ([docs/guides/mise.md](https://github.com/betagouv/csplab/blob/HEAD/docs/guides/mise.md)), il installe et épingle lui-même les outils déclarés dans la section `[tools]` de `mise.toml`.
- Docker + Docker Compose (Colima, Docker Desktop, OrbStack…)
- [scw](https://www.scaleway.com/en/docs/scaleway-cli/quickstart/), installé par mise : les secrets des services sont lus dans Scaleway Secret Manager. `scw init` enregistre une [clé d'API](https://www.scaleway.com/en/docs/iam/how-to/create-api-keys/) et le projet CSPLab (identifiants fournis par l'équipe) dans `~/.config/scw/config.yaml`.
