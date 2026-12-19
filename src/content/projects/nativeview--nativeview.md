---
repo: "nativeview/nativeview"
name: "nativeview"
description: "Declarative cross-platform UI engine with native-speed, multi-backend, written in Rust"
readmeQualityOk: true
url: "https://github.com/nativeview/nativeview"
homepage: "http://nativeview.org/"
language: "Rust"
languages: ["Rust"]
languagePcts: [62]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-11-25T00:37:52Z"
lastCommitAt: "2026-12-19T09:35:15Z"
lastReleaseAt: "2026-12-16T10:27:10Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 80
undervaluedScore: 57
maintainers: ["samuelscheit"]
openGraphImageUrl: "https://opengraph.githubassets.com/372003743fa58461b8f9992c6e21d0ff2359a148b504f77ad0a1de5664325742/nativeview/nativeview"
fundingLinks: ["GITHUB:https://github.com/samuelscheit", "PATREON:https://patreon.com/samuelscheit", "BUY_ME_A_COFFEE:https://buymeacoffee.com/samuelscheit"]
discussionCount: 0
---

> **Note**
>
> **Active construction, tracked honestly:** every package is graded L0–L4 in [`docs/progress.json`](https://github.com/nativeview/nativeview/blob/HEAD/docs/progress.json) (currently **2 L4 Gold Standard**, **84 L3 Production-Grade**, **45 L2 Working Core**, **6 L1 Prototype**, and **0 L0 stubs** across 137 tracked packages — live dashboard below). Contributions, issues, and feedback are very welcome — open a PR/discussion or [reach out here](https://samuelscheit.com/#contact).

---

## Write UI Once in Rust

`nativeview` pairs a zero-VDOM `view!` macro and fine-grained push-pull signals with an OKLCH accessible UI kit — writing straight into a cache-line-aligned `NodeStore` with zero JS VM overhead:
