---
repo: "BaseAdresseNationale/mes-adresses-api"
name: "mes-adresses-api"
description: "Composante API de Mes Adresses"
readmeQualityOk: true
url: "https://github.com/BaseAdresseNationale/mes-adresses-api"
homepage: "https://mes-adresses.data.gouv.fr"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 11
forks: 2
openIssues: 8
closedIssues: 26
watchers: 4
contributors: 13
recentReleases: 0
createdAt: "2019-03-06T12:46:12Z"
lastCommitAt: "2026-12-14T09:56:56Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 66
maintainers: ["fufeck", "MaGOs92", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb875af46780aa77404899f0c8bf0346e32ec78efd0de3067613cbb4346230ca/BaseAdresseNationale/mes-adresses-api"
---

# Mes Adresses API

Mes adresses api est un dispositif logiciel composé de deux application

- API: permettant la gestion de bases d’adresses à l’échelon local coupler avec [Mes adresses](https://github.com/BaseAdresseNationale/mes-adresses)
- CRON: permettant le deploiement continue des BALs de mes-adresses-api vers [Api de depot](https://github.com/BaseAdresseNationale/api-depot)

## 📚 Documentation

Une documentation plus complète et des guides d’utilisation sont disponibles dans le [Wiki](https://github.com/BaseAdresseNationale/mes-adresses-api/wiki).

## Pré-requis

- [Node.js](https://nodejs.org) 22
- [yarn](https://www.yarnpkg.com)
- [PostgresSQL](https://www.postgresql.org/)

### Postgres

Le base de donnée postgres doit avoir l'extension postgis d'installé

```
CREATE EXTENSION postgis
```

## Utilisation

### Installation

Installation des dépendances Node.js

```
yarn
```

Créer les variables d'environnement

```bash
cp .env.sample .env
```

On pourra ensuite éditer les variables d'environnement dans le fichier `.env` si nécessaire.

### Développement

Lancer l'api de développement :

```
$ yarn dev:api
```

Lancer le cron de développement :

```
$ yarn dev:cron
```
