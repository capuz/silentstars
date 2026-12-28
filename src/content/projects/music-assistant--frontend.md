---
repo: "music-assistant/frontend"
name: "frontend"
description: "Repository hosting the source of the (Vue3) frontend of Music Assistant"
readmeQualityOk: true
url: "https://github.com/music-assistant/frontend"
language: "TypeScript"
languages: ["TypeScript", "Vue"]
languagePcts: [71, 29]
stars: 106
forks: 201
openIssues: 0
closedIssues: 4
watchers: 9
contributors: 100
recentReleases: 0
createdAt: "2022-08-23T13:54:24Z"
lastCommitAt: "2026-12-28T16:09:56Z"
lastReleaseAt: "2023-08-03T00:48:21Z"
status: "thriving"
tags: ["funded", "fork_magnet"]
healthScore: 100
undervaluedScore: 55
maintainers: ["marcelveldt", "stvncode", "maximmaxim345"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d1224d7e0af25cdcd8ddad61b281878ac8e6345457fb89c19813e23bfe91d3a/music-assistant/frontend"
fundingLinks: ["CUSTOM:https://www.openhomefoundation.org"]
---

# Music Assistant frontend (Vue PWA)

The Music Assistant frontend/panel is developed in Vue, development instructions below.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=johnsoncodehk.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=johnsoncodehk.vscode-typescript-vue-plugin).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=johnsoncodehk.vscode-typescript-vue-plugin) to make the TypeScript language service aware of `.vue` types.

If the standalone TypeScript plugin doesn't feel fast enough to you, Volar has also implemented a [Take Over Mode](https://github.com/johnsoncodehk/volar/discussions/471#discussioncomment-1361669) that is more performant. You can enable it by the following steps:
