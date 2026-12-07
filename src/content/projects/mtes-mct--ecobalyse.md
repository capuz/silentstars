---
repo: "MTES-MCT/ecobalyse"
name: "ecobalyse"
description: "Accélerer la mise en place de l'affichage environnemental"
readmeQualityOk: true
url: "https://github.com/MTES-MCT/ecobalyse"
homepage: "https://ecobalyse.beta.gouv.fr"
language: "Elm"
languages: ["Elm", "Python"]
languagePcts: [68, 25]
topics: ["environment", "carbon-emissions", "carbon-footprint", "simulation", "environmental-footprint"]
stars: 52
forks: 14
openIssues: 159
closedIssues: 760
watchers: 2
contributors: 26
recentReleases: 0
createdAt: "2021-08-18T15:18:29Z"
lastCommitAt: "2026-12-07T09:39:46Z"
lastReleaseAt: "2024-09-12T08:23:24Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 95
undervaluedScore: 56
maintainers: ["n1k0", "nicolaspkandeel", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/191f303d2d4e6e8009b0da0b536bcd3d88ab2e0e5cfdd2612bbb32f54296ab34/MTES-MCT/ecobalyse"
---

# Ecobalyse 

> Accélerer la mise en place de l’affichage environnemental

L’application est accessible [à cette adresse](https://ecobalyse.beta.gouv.fr/).

> Note: le projet Ecobalyse s’appellait initialement **Wikicarbone**.

## Socle technique et prérequis

Le frontend de cette application est écrit en [Elm](https://elm-lang.org/). Vous devez disposer d’un environnement [NodeJS](https://nodejs.org/fr/) 22+ et `npm`. Pour le backend vous devez disposer d’un environnement [python](https://www.python.org/) >=3.12, [uv](https://docs.astral.sh/uv/) et [gettext](https://www.gnu.org/software/gettext/) sur votre machine. Pour disposer des impacts détaillés en local, une clé de déchiffrement et l'utilitaire [`transcrypt`](https://github.com/elasticdog/transcrypt) sont requis.

[docker](https://www.docker.com/) est également une dépendance requise pour lancer la suite de tests.

## Configuration

Les variables d’environnement décrites ci-dessous doivent être définies. En développement, copiez le fichier `.env.sample`, renommez-le `.env`, et mettez à jour les valeurs qu’il contient ; le serveur de développement chargera les variables en conséquences.
