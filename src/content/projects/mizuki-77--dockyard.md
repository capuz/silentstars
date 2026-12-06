---
repo: "Mizuki-77/dockyard"
name: "dockyard"
description: "Dockyard 船坞 · WWII Battleship Reference Archive (Astro + YAML data layer, every data point traceable to its source)"
originalDescription: "Dockyard 船坞 · 二战战舰资料站（Astro + YAML 数据层，每条数据可溯源到来源）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Mizuki-77/dockyard"
homepage: "https://archive.dockyard.workers.dev"
language: "Astro"
languages: ["Astro", "TypeScript"]
languagePcts: [56, 20]
topics: ["astro", "digital-humanities", "naval-history", "warships", "ww2", "yaml"]
stars: 36
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-20T05:08:03Z"
lastCommitAt: "2026-12-06T12:21:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 39
maintainers: ["Mizuki-77"]
openGraphImageUrl: "https://opengraph.githubassets.com/2d3a8d16c8bba23d62abe449e81ba864f6e8abf98e2e358f82ad22b7c4d6b3c5/Mizuki-77/dockyard"
---

# Dockyard · 船坞

> A reference archive of World War II battleships. **Every data point carries a time window and a source, and disputed claims are kept side by side rather than picking one to publish.**

Online site: <https://archive.dockyard.workers.dev>

---

## What is this

Most reference sites on this subject follow the pattern "one page per ship, specs in a single table". Going deeper reveals three problems:

1. **Specifications change over time.** The Bismarck was in service for only 9 months before she sank, yet her radar, camouflage, organization, and anti-aircraft gun positions all changed. A static table compresses a stretch of history into a single moment.
2. **Historical sources contradict each other.** Displacement, speed, and credit for sinkings often differ from source to source; that is the norm. Most sites pick one figure and publish it, and readers never learn that other accounts exist.
3. **Provenance is unclear.** The numbers are there, but nobody knows which archive they come from, what grade of evidence supports them, or when they were collected.

This project solves these three points as data-model problems rather than as editorial policy:
