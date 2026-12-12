---
repo: "jonapoul/aktual"
name: "aktual"
description: "Unofficial client for Actual Budget - supporting Android and JVM desktop"
readmeQualityOk: true
url: "https://github.com/jonapoul/aktual"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
topics: ["actual", "actual-budget", "android", "desktop", "jvm", "compose-multiplatform", "jetpack-compose", "kotlin-multiplatform"]
stars: 48
forks: 1
openIssues: 15
closedIssues: 627
watchers: 3
contributors: 2
recentReleases: 1
createdAt: "2024-03-02T20:38:00Z"
lastCommitAt: "2026-12-12T18:34:35Z"
lastReleaseAt: "2026-11-20T03:54:07Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 99
undervaluedScore: 55
maintainers: ["jonapoul", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a853f879b5b5bd3b25f02fba43cad871e70535fc9cbc34b0552d3ff3a18564c8/jonapoul/aktual"
---

# About

[Actual Budget](https://github.com/actualbudget/actual) is a free, open-source personal finance app built around envelope budgeting: you give every dollar a job, and move money between categories as plans change. It's local-first, meaning each device keeps its own copy of your budget and works without a connection. You run (or rent) an Actual server, which syncs changes between your devices and can also handle bank sync and end-to-end encryption. Actual's official apps are a web app and an Electron desktop app.

Aktual is a separate, unofficial app for Android and desktop that works with the same server and the same budgets. It's written from scratch in Kotlin Multiplatform with a native UI, rather than wrapping Actual's web app. It downloads your budget from your Actual server, works on it locally and syncs changes back, so you can switch between Aktual and Actual's own apps on the same budget.

> **Caution**
>
> Aktual is an unofficial pet project. It isn't affiliated with or supported by the Actual team, so please don't report Aktual bugs upstream.
