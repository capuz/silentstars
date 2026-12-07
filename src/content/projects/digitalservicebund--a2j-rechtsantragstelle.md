---
repo: "digitalservicebund/a2j-rechtsantragstelle"
name: "a2j-rechtsantragstelle"
description: "⚖️ Zugang zu Recht - Access to Justice - A2J ⚖️"
readmeQualityOk: true
url: "https://github.com/digitalservicebund/a2j-rechtsantragstelle"
homepage: "https://service.justiz.de"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["a2j", "rast", "zov"]
stars: 13
forks: 3
openIssues: 0
closedIssues: 11
watchers: 5
contributors: 37
recentReleases: 0
createdAt: "2023-02-07T14:16:41Z"
lastCommitAt: "2026-12-07T10:29:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 100
undervaluedScore: 72
maintainers: ["dependabot[bot]", "aaschlote", "ingriddorio"]
openGraphImageUrl: "https://opengraph.githubassets.com/4517ad7df7e946b68c616b3911dd9a0d1052ef0cba70d3c35da5156083e52a66/digitalservicebund/a2j-rechtsantragstelle"
---

# A2J / Access to Justice / Zugang zu Recht

This repository runs https://service.justiz.de/. We provide user-centered access to digital justice services. To find out more, check our [project homepage](https://www.zugang-zum-recht-projekte.de/)

## Requirements

- Node (>= 26)
- Docker (Redis, S3 bucket)

### Local development

With Node installed, install and enable `corepack` (this only needs to happen once, Node 25+ no longer ships it):

```sh
npm install -g corepack
corepack enable
```

Then, install dependencies, start necessary services and run the app:

```sh
pnpm install
docker compose up -d
pnpm run dev
```

The app will be served on http://localhost:3000, assets are rebuilt on file save.

### Content

There are several options for fetching content: Local CMS, staging CMS, local content file. To find out more, [check](https://github.com/digitalservicebund/a2j-rechtsantragstelle/blob/HEAD/doc/content.md).

### Tests

- [Unit tests](https://github.com/digitalservicebund/a2j-rechtsantragstelle/blob/HEAD/doc/unit-tests.md)
- [E2E Tests](https://github.com/digitalservicebund/a2j-rechtsantragstelle/blob/HEAD/doc/e2e-tests.md)
