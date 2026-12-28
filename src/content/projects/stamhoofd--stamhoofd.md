---
repo: "stamhoofd/stamhoofd"
name: "stamhoofd"
description: "User friendly software for associations and non-profits"
readmeQualityOk: true
url: "https://github.com/stamhoofd/stamhoofd"
homepage: "https://www.stamhoofd.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [81]
topics: ["nonprofit-organizations", "monorepo"]
stars: 77
forks: 19
openIssues: 0
closedIssues: 57
watchers: 3
contributors: 14
recentReleases: 0
createdAt: "2019-12-12T20:00:08Z"
lastCommitAt: "2026-12-28T13:42:17Z"
lastReleaseAt: "2026-06-30T14:42:23Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 99
undervaluedScore: 54
maintainers: ["SimonBackx", "claude", "bdeletter"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b6de3eb56c192960c162d3e7f96ce97ab062bb3adf73fe344a04e0e75a7d477/stamhoofd/stamhoofd"
---

Supporting clubs and non-profits with great software

# Folder structure

We use monorepo to make it easier for new contributors to make changes without having to work in different repositories and creating multiple pull requests.

## Frontend

For everything frontend related, you can take a look at the readme in the frontend folder. We have two SPA, written with Vue + TypeScript. The frontend is build on a custom (open-source) framework 'vue-app-navigation' that makes handing responsive and app-like views/navigation/animations easy. You'll see that it is easy to learn and understand.

## Backend

Documentation and code is located in the backend folder.

## Shared

Reusable libraries live under `packages/`, grouped by runtime (`common`, `node`,
and `browser`). Their published names mirror these locations, such as
`@stamhoofd/common-errors` and `@stamhoofd/common-encoding`. Each library owns its README and guides.
These libraries are standalone: they can only depend on other libraries in `packages/`, never on
other `@stamhoofd` packages. The `stamhoofd/standalone-package-imports` lint rule enforces this.
