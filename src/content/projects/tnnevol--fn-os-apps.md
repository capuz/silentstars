---
repo: "tnnevol/fn-os-apps"
name: "fn-os-apps"
description: "Monorepo of fnOS apps for Feiniu fnOS"
originalDescription: "飞牛 fnOS 应用 Monorepo"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/tnnevol/fn-os-apps"
homepage: "https://fnapps-doc.tnnevol.cn/"
language: "Shell"
languages: ["Shell", "Vue"]
languagePcts: [40, 21]
topics: ["fnos", "fnos-app", "fnpack"]
stars: 54
forks: 1
openIssues: 0
closedIssues: 26
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-05-15T09:24:57Z"
lastCommitAt: "2026-12-22T08:57:52Z"
lastReleaseAt: "2026-06-03T09:10:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 42
maintainers: ["tnnevol"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ff694f66c20b590be49903a157d681fb92982ba43d83e52e3e2ab280013c8ff/tnnevol/fn-os-apps"
---

# fnOS Apps

Monorepo of apps for Feiniu fnOS.

> **The dsh app is no longer maintained.** To install the Feiniu DeepSeek Harness app, go to
> [FNOSP/fnos-dsh](https://github.com/FNOSP/fnos-dsh).

## What this is

An **agent-driven** app conversion pipeline: it converts web apps from various open-source projects into native Feiniu fnOS app packages (FPK), so they can be installed, started, stopped, and upgraded from the fnOS App Center.

**The current conversion source is the [1Panel App Store](https://github.com/1Panel-dev/appstore) (265 apps).** Conversion follows the
[conversion spec](https://fnapps-doc.tnnevol.cn/development/1panel-conversion), advancing in batches by tier:

| Batch | Meaning | Count |
| --- | --- | --- |
| T0 | Apply template directly (single container, single port, stateless) | 14 |
| T1 | Stateful rework (data stored on target NAS) | 125 |
| T2 | Resource integration rework (requires external database or middleware) | 47 |
