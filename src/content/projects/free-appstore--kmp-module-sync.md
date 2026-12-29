---
repo: "free-appstore/kmp-module-sync"
name: "kmp-module-sync"
description: "Supports developing HarmonyOS projects with Compose Multiplatform in IDEA/AS, and supports development alongside official KMP projects. The HarmonyOS side is supported by the CPF-KMP-CMP open-source community, which addresses CPF not providing some official KMP targets."
originalDescription: "支持在 IDEA/AS 中使用 Compose Multiplatform 开发鸿蒙项目，并支持与官方 KMP 项目开发，鸿蒙侧由 CPF-KMP-CMP 开源社区提供支持，解决 CPF 未提供部分官方KMP目标的问题"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/free-appstore/kmp-module-sync"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [77]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-19T21:14:06Z"
lastCommitAt: "2026-12-29T11:29:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 33
maintainers: ["free-appstore"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cc47881808b50605bc4055c5878f1a2ed4f964be35f787dfae896712b758702/free-appstore/kmp-module-sync"
---

# KMP Module Sync

A multi-platform project example built on Kotlin Multiplatform + Compose Multiplatform, demonstrating how a standalone HarmonyOS (OHOS) project can reuse the `commonMain` source code of a KMP module.

`kmp-app/shared` is the single source of truth for shared multi-platform code. It is synced to `harmony-app/shared-bridge` via a Gradle plugin, so Android / Desktop (JVM) / iOS / Web (JS & WasmJS) / HarmonyOS all share the same business and UI code.

From left to right: ohos(harmony), ios, android, desktop(JVM), web

## IDEA Plugin

| Generator                       | Tool Window                         |
|---------------------------------|-------------------------------------|
|  |  |
