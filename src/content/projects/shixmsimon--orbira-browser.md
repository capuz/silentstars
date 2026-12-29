---
repo: "ShixmSimon/orbira-browser"
name: "orbira-browser"
description: "Orbira Browser, a HarmonyOS browser with a Chromium kernel and open extension plugin support (based on https://github.com/miramira8295/chromium-hmos)"
originalDescription: "Orbira 浏览器，一款鸿蒙浏览器，Chromium内核，开放扩展插件（基于 https://github.com/miramira8295/chromium-hmos）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ShixmSimon/orbira-browser"
language: "C++"
languages: ["C++", "HTML"]
languagePcts: [50, 43]
stars: 14
forks: 1
openIssues: 14
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-22T12:08:53Z"
lastCommitAt: "2026-12-29T11:30:42Z"
lastReleaseAt: "2026-11-05T08:28:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 70
undervaluedScore: 41
maintainers: ["ShixmSimon"]
openGraphImageUrl: "https://opengraph.githubassets.com/09e9d5d86e32f2a26453e942d84738f23ae9318645c6009b264f8eee380d108d/ShixmSimon/orbira-browser"
---

# Chromium HarmonyOS Adaptation Layer (Orbira development line)

This branch **`hmos-159-adapter`** is the main development line for the Orbira browser. It carries the HarmonyOS adaptation migration to Chromium **159** (built on the 158-line adaptation increments, with real-device regression testing done on this line). The stable build is kept in `hmos-155-adapter`. Historical baselines are kept as `hmos-154-adapter`, `hmos-157-adapter`, and `hmos-158-adapter`.

The application shell (ArkUI interface, panels, preferences, and HAP packaging) is maintained in `overlay/chromium-ui/` in this repository. The engine adaptation source code is in the `overlay/` directory alongside it. This is an independent, unofficial project and does not represent the official positions of Google, Chromium, Huawei, or OpenHarmony.

> **Phone only.** Large-screen routes such as tablets and 2in1 follow the upstream mechanism, but they have not been adapted or verified, because there are no tablet devices. Phone packages can be installed on tablets via HarmonyOS compatibility mode. After installation, the shell only provides the phone UI form (TBD).
