---
repo: "datagouv/apistration"
name: "apistration"
description: "API Entreprise & API Particulier : Site (APIM, documentation) et API"
readmeQualityOk: true
url: "https://github.com/datagouv/apistration"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [85]
stars: 15
forks: 10
openIssues: 1
closedIssues: 25
watchers: 2
contributors: 35
recentReleases: 0
createdAt: "2026-04-02T13:49:42Z"
lastCommitAt: "2026-12-29T16:55:29Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 63
maintainers: ["skelz0r", "dependabot[bot]", "Samuelfaure"]
openGraphImageUrl: "https://opengraph.githubassets.com/5dcf37404846135a0e62f73b931b7d48a01fc60d84372974c75bc11f370da91b/datagouv/apistration"
---

# APIstration

API and site (APIM + documentation) for [API Entreprise](https://entreprise.api.gouv.fr) and [API Particulier](https://particulier.api.gouv.fr) — French government APIs providing certified data about companies and individuals.

Built and maintained by [DINUM](https://www.numerique.gouv.fr/) (Direction Interministérielle du Numérique).

## Structure

- [`siade/`](https://github.com/datagouv/apistration/blob/HEAD/siade/) — API application (Système d'Information des API de l'État)
- [`site/`](https://github.com/datagouv/apistration/blob/HEAD/site/) — Admin / APIM / documentation (formerly [`etalab/admin_api_entreprise`](https://github.com/etalab/admin_api_entreprise))
- [`mocks/`](https://github.com/datagouv/apistration/blob/HEAD/mocks/) — Test data and sandbox mock server for API Entreprise (v3+) and API Particulier staging environments
- [`clients/`](https://github.com/datagouv/apistration/blob/HEAD/clients/) — SDKs officiels construits sur les specs OpenAPI versionnées dans [`commons/swagger/`](https://github.com/datagouv/apistration/blob/HEAD/commons/swagger).
