---
repo: "orangeofcarl0-sys/dsh-large-proj-perf"
name: "dsh-large-proj-perf"
description: "DSH large-session performance plugin: zero-copy fork + projection warmup + chunked materialize"
originalDescription: "DSH large-session performance plugin: zero-copy fork + projection warmup + chunked materialize"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/orangeofcarl0-sys/dsh-large-proj-perf"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["deepseek-harness", "dsh-plugin", "performance"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-15T18:26:39Z"
lastCommitAt: "2026-12-11T19:54:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 37
maintainers: ["orangeofcarl0-sys"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f8d5a5430ebb44f7e119b08c9a0b44528e7032b46a4e009d302e17aa04fdf0d/orangeofcarl0-sys/dsh-large-proj-perf"
---

> **⚠️ Recent important updates**
>
> - **1.10.0 (breaking)** removes three capabilities that never take effect on dsh 0.2.2. The config keys drop from 22 to 17 (`warmupEnabled` / `warmOnCreated` / `fastInitFor` / `preparedCacheTrim` / `preparedCacheSize` are deleted), and a late-binding bug where config changes did not take effect is fixed.
> - Supported range **dsh >= 0.2.2-rc.1 and < 0.4.0**. 0.3.0-alpha.1 is adapted (the fast fold re-mounts `sessionData.states.buildCell`, and zero-copy fork / cold-read write-back is retired). Older or newer dsh versions are skipped by the load gate (log `skipping profile bundle`).
> - Performance milestones: **1.8.0** cold read 21.2 s → 3.0 s; **1.9.0** steady-state RSS 1324 → 690 MB; **1.12.0** browser-side offscreen row containment, batch paging blocking 2 836 → 1 489 ms (about −47%), the first measured rendering pipeline.
> - **1.16.0** consolidates the measurement docs and fixes structural debt in the diagnostic facilities. There are no user-visible capability changes.
