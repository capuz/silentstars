---
repo: "etalab/data_pass"
name: "data_pass"
description: "DataPass"
readmeQualityOk: true
url: "https://github.com/etalab/data_pass"
homepage: "https://datapass.api.gouv.fr"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [72]
stars: 5
forks: 9
openIssues: 0
closedIssues: 1
watchers: 4
contributors: 25
recentReleases: 0
createdAt: "2023-11-30T11:30:20Z"
lastCommitAt: "2026-12-24T09:59:03Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 100
undervaluedScore: 94
maintainers: ["Samuelfaure", "jbfeldis", "skelz0r"]
openGraphImageUrl: "https://opengraph.githubassets.com/f10777a9f3a57ae68aa5a24ba1c4559d0ae16f92a6f9b7922b5b29c1af44b163/etalab/data_pass"
postedAt: "2026-09-21T09:22:04.623Z"
---

# DataPass

L'outil de gestion des habilitations juridiques pour les données à accès restreint.

Version en ligne:
[https://sandbox.datapass.api.gouv.fr/](https://sandbox.datapass.api.gouv.fr/)

Les comptes disponibles en simili-production (couple email/password sur
ProConnect) :

Via le fournisseur d'identité ProConnect (le choix de l'organisation s'effectue
en dehors de DataPass) :

- `user@yopmail.com` / `user@yopmail.com`: simple demandeur qui possède
  plusieurs habilitations sur
  la première organisation de liste (Commune de Clamart)
- `api-entreprise@yopmail.com` / `api-entreprise@yopmail.com`: instructeur pour
  API Entreprise, sans habilitation
- `datapass@yopmail.com` pour un compte admin / toute instruction

Via un fournisseur d'identité fictif, qui est configuré pour sélectionner /
ajouter des organisations :
