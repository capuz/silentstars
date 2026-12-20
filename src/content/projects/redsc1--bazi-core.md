---
repo: "RedSC1/bazi_core"
name: "bazi_core"
description: "Dart/Flutter BaZi (八字) calculation library with support for true solar time, configurable early and late zi hour, lunar/solar calendar conversion, and related features."
originalDescription: "Dart/Flutter 八字（BaZi）计算库，支持真太阳时、早晚子时配置、农历/阳历转换等功能。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/RedSC1/bazi_core"
homepage: "https://pub.dev/packages/bazi_core"
language: "Dart"
languages: ["Dart"]
languagePcts: [98]
topics: ["astrology", "bazi", "chinese-calendar", "dart", "four-pillars", "redsc1"]
stars: 12
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-02-18T09:43:28Z"
lastCommitAt: "2026-12-20T14:57:04Z"
lastReleaseAt: "2026-10-13T08:38:23Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 65
undervaluedScore: 34
maintainers: ["RedSC1"]
openGraphImageUrl: "https://opengraph.githubassets.com/9aaf8a7ef8bcc5f5f43af41ed3798a1da6e6837fe89d6aefe7a8384765af471b/RedSC1/bazi_core"
---

# bazi_core

[English](https://github.com/RedSC1/bazi_core/blob/HEAD/README_EN.md)

A pure Dart BaZi library based on `ephemeris_lite`, ported from this project's `bazi-lite`.
Supports the Four Pillars, Ten Gods, hidden stems, Changsheng (life stages), Nayin, Shensha (spirit stars), clashes, combinations, harms and penalties, luck start and luck cycle tables, and reverse lookup from birth date and hour.

> **Major breaking update**: The rewritten API is incompatible with the old `0.6.x` version. Please read the [migration guide](https://github.com/RedSC1/bazi_core/blob/main/doc/migration.md) before upgrading. The old implementation and license are still kept in the Git history.
> The new version migrates the astronomy and calendar core from `sxwnl_spa_dart` to `ephemeris_lite`.
