---
repo: "sfytj/hongguo-konglong"
name: "hongguo-konglong"
description: "Hongguo Konglong short drama: an Android / Windows dual-platform Hongguo short drama client with no ads and no backdoor links, clean and pure. Supports online viewing and downloading of Hongguo short dramas."
originalDescription: "恐龙红果短剧：安卓 / Windows 双平台红果短剧客户端，无广告、无后门链接，干净纯粹。支持红果短剧在线观看与短剧下载。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/sfytj/hongguo-konglong"
language: "Dart"
languages: ["Dart"]
languagePcts: [61]
topics: ["duanju", "hongguo", "hongguo-desktop", "hongguo-drama", "hongguo-duanju", "hongguo-player", "hongguo-short-drama", "hongguoduanju", "short-drama"]
stars: 20
forks: 0
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-11-25T12:25:43Z"
lastCommitAt: "2026-12-14T10:03:57Z"
lastReleaseAt: "2026-12-09T12:44:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["sfytj", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/725460582062b8af819242349f76167b54e8f2de11758df22e656d5175d0d5c2/sfytj/hongguo-konglong"
---

# Little Dinosaur Short Drama

Android / Windows short drama client · Flutter UI + Go native core

## Playback Check

- **Check time**: 2026-12-14 18:03:05
- **Check status**: ✅ Playback normal

## Introduction

- **UI**: Light mint background, white cards, outlined sticker-style elements and large bold headings, with the color scheme taken from the little dinosaur in the app icon. Phones, tablets, desktops and TVs each have their own layout.
- **Core**: Site source requests, parsing, caching, download scheduling and the local playback proxy are all implemented in Go (`native/core`) and exposed to Dart through a C ABI. The UI depends only on `ChangeNotifier`, with no additional state management framework.
- **Site source**: A built-in Hongguo site source, which is a JS module loaded at runtime (`native/core/bundled/hongguo`, embedded into the binary via `go:embed`). The module can check GitHub for hot updates. Update packages are signed with Ed25519 and verified with SHA-256. Versions only move upward, and if any step fails it falls back to the built-in copy. In mainland China, `gh-proxy.com` and `ghfast.top` are preferred, with the official raw endpoint and jsDelivr as fallbacks.
