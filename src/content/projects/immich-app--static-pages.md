---
repo: "immich-app/static-pages"
name: "static-pages"
description: "Sites and packages for Immich"
readmeQualityOk: true
url: "https://github.com/immich-app/static-pages"
homepage: "https://immich.app"
language: "TypeScript"
languages: ["TypeScript", "Svelte"]
languagePcts: [50, 48]
stars: 18
forks: 106
openIssues: 1
closedIssues: 6
watchers: 3
contributors: 131
recentReleases: 10
createdAt: "2024-07-01T17:38:28Z"
lastCommitAt: "2026-12-26T19:02:24Z"
lastReleaseAt: "2026-12-17T17:40:09Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 85
maintainers: ["jrasm91", "renovate[bot]", "danieldietzler"]
openGraphImageUrl: "https://opengraph.githubassets.com/a306a1243c874f2b2a50e798ce1164ef1739fe6452907a4d8f94980d27ee224c/immich-app/static-pages"
fundingLinks: ["CUSTOM:https://buy.immich.app", "CUSTOM:https://immich.store"]
postedAt: "2026-11-02T11:44:50.353Z"
---

# Static sites

## Structure

This repository structure is as follows

```
apps/      <-- web apps
packages/  <-- npm packages
```

## Setup

Install [Mise](https://mise.jdx.dev/installing-mise.html) and then activate it via `mise install`.

## Mise commands

This `mise dev` command watches both `packages/ui` and `packages/svelte-markdown-preprocess` for changes and rebuilds them automatically. It also launches a svelte-kit development server for the selected app, or `root.immich.app` if unspecified.

```
mise dev                 # launches root.immich.app
mise dev <app>           # launches <app>.immich.app

# examples
mise dev api
mise dev awesome
mise dev buy
mise dev get
mise dev my
mise dev root
mise dev ui
##
```
