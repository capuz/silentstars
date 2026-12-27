---
repo: "AntelopeJS/interfaces"
name: "interfaces"
description: "The interface registry the ajs CLI reads to find which modules implement an interface."
readmeQualityOk: true
url: "https://github.com/AntelopeJS/interfaces"
homepage: "https://antelopejs.com/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [76]
topics: ["antelopejs", "hexagonal-architecture", "interfaces", "registry", "typescript"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 6
recentReleases: 0
createdAt: "2025-05-08T19:59:26Z"
lastCommitAt: "2026-12-27T15:40:17Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 78
maintainers: ["Upd4ting", "renovate[bot]", "dada-sudo"]
openGraphImageUrl: "https://opengraph.githubassets.com/0433786ab47b69945cab84d136ad5039c6c7e995591dcc8547b93f5c45c59ec3/AntelopeJS/interfaces"
---

# AntelopeJS interface registry

**The interface registry the ajs CLI reads to find which modules implement an interface.**

[Documentation](https://framework.antelopejs.com/docs/module-development/interface-registry) · [All interfaces and providers](https://github.com/AntelopeJS/antelopejs#ecosystem)

The catalog the `ajs` CLI reads to find which modules implement an interface. It holds metadata only: the interface packages and their implementations live on npm.

## What it does

- `ajs project modules install` finds the interfaces a project imports without an implementation, and offers the modules this registry lists for them.
- `ajs module init` offers the starred interfaces of this registry when it scaffolds a module, and the templates listed here.
- `ajs project init` also offers complete project templates, including **DMS**, **DMS Connect Demo**, **DMS Demo**, and **DMS Adonis**.
- Each interface has a folder under `interfaces/` with a `manifest.json`: a description, the interface package and the modules that implement it.
- The root `manifest.json` maps each interface package to its folder and lists the starred interfaces and the project templates.
