---
repo: "davncl-star/hghub-hongguo-plugins"
name: "hghub-hongguo-plugins"
description: "HGhub HPP single-file plugin set: 48 sources (紅果／青空／AGE／51吃瓜 + 44 sources)"
originalDescription: "HGhub HPP 單檔插件集：48 個站源（紅果／青空／AGE／51吃瓜＋44 源）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/davncl-star/hghub-hongguo-plugins"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-02T04:18:25Z"
lastCommitAt: "2026-12-06T12:28:08Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 26
maintainers: ["ziyun"]
openGraphImageUrl: "https://opengraph.githubassets.com/f6aa67fbc63cc8e818d65e9f237c6aa78ba5698b9ab2052515f4f92fbcada2a4/davncl-star/hghub-hongguo-plugins"
---

# HGhub 真果鑑 Plugin Set

A single-file HGhub HPP plugin set with 40 sources (v0.6.15): the existing 紅果／青空／AGE／51吃瓜, plus CoderL98's 13 sources, 真果鑑's 17 sources, and 小果影視's 6 sources. Porting rules and the full list are in `SOURCES.md`. The target platform is Android.

## Requirements

- HGhub with the `host-patch/hghub-cenc.patch`, `host-patch/hghub-cancel-fault.patch`, and `host-patch/hghub-image-singleflight.patch` applied. These cover CENC/WebView/home-page layout, false circuit-breaking caused by cancelled requests, and duplicate image downloads plus in-flight downloads being cancelled, respectively.
- The host must declare the `cenc` feature. Without the host patch applied, the 紅果 plugin stays disabled.
- 青空 login requires the host to support `webview` and the `localStorageKey` completion condition.
- Per-category home pages showing 5 items, 3 concurrent requests per source, and cross-restart caching/cache cleanup require HGhub 0.0.13. The AVToday playback fix depends only on HPP 1.0.
