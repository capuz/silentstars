---
repo: "dvsa/cvs-app-vtm"
name: "cvs-app-vtm"
description: "Angular Application to allow users to manage vehicle and test information"
readmeQualityOk: true
url: "https://github.com/dvsa/cvs-app-vtm"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [85]
topics: ["cvs-project"]
stars: 8
forks: 5
openIssues: 1
closedIssues: 0
watchers: 7
contributors: 56
recentReleases: 0
createdAt: "2019-09-09T11:45:46Z"
lastCommitAt: "2026-12-23T09:44:34Z"
lastReleaseAt: "2024-10-23T06:44:43Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 79
undervaluedScore: 63
maintainers: ["pbardy2000", "matthew2564", "tomcrawleyy"]
openGraphImageUrl: "https://opengraph.githubassets.com/43ca1093c6ec50a0c7a367bf8ae3cb69910d78eeb6fa5a098e84da3d8496c52e/dvsa/cvs-app-vtm"
---

# cvs-app-vtm

Vehicle Test Management (VTM): the Angular frontend DVSA staff use to create and amend technical records and test results.

## Tech stack

- [Angular](https://angular.dev) with [NgRx](https://ngrx.io) (store, effects, entity, router-store)
- [GOV.UK Frontend](https://frontend.design-system.service.gov.uk/) for styling
- Azure AD SSO via MSAL
- [Vitest](https://vitest.dev) for unit tests, [Biome](https://biomejs.dev) for linting
- [Bun](https://bun.sh) (installed as a dev dependency) runs the env and utility scripts

## Getting started

### Prerequisites

- Node and npm versions from [`.nvmrc`](https://github.com/dvsa/cvs-app-vtm/blob/HEAD/.nvmrc) / `engines` in [`package.json`](https://github.com/dvsa/cvs-app-vtm/blob/HEAD/package.json)
- [git-secrets](https://github.com/awslabs/git-secrets) (used by the pre-commit hook)

### Setup

1. `npm install`
2. Copy [`.env.example`](https://github.com/dvsa/cvs-app-vtm/blob/HEAD/.env.example) to `.env` and fill in the Azure SSO and API values
3. `npm start`, then open http://localhost:4200
