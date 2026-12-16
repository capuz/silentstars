---
repo: "versereyh-commits/After-Effects-Plugin-Localizer"
name: "After-Effects-Plugin-Localizer"
description: "AE plugin real-time localization tool"
originalDescription: "AE插件实时汉化工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/versereyh-commits/After-Effects-Plugin-Localizer"
language: "Python"
languages: ["Python"]
languagePcts: [96]
stars: 36
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-16T20:09:08Z"
lastCommitAt: "2026-12-16T16:42:07Z"
lastReleaseAt: "2026-10-19T15:32:59Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 32
maintainers: ["versereyh-commits"]
openGraphImageUrl: "https://opengraph.githubassets.com/181617bfc13a6d76f5a408133da5de63b096868e3450fbc9bc2f50d03fea61f4/versereyh-commits/After-Effects-Plugin-Localizer"
---

# AE Localizer (After Effects Plugin Localizer)

Current version **1.4.6**: [Download installer](https://github.com/versereyh-commits/After-Effects-Plugin-Localizer/releases/latest). Fixes an issue where pseudo-effects in scripts such as Motion 4 caused parameter reading to hang ([Issue #2](https://github.com/versereyh-commits/After-Effects-Plugin-Localizer/issues/2)). The parameter page now supports cancelling reads. Labels of the pseudo-effects themselves cannot be renamed yet. Fixes garbled text in BCC Glow OBS parameters after pre-composing in AE 2027 (27.0.0.78, Windows code page 936). If garbling has already appeared, reapply the translated names. Improves protection of parameter restore records, restoration before exit, and verification of dropdown option instances. Before upgrading, save your project and close AE.

A Windows utility that translates **effect names**, **effect category names** and **parameter names** in After Effects into Chinese in real time. Since 1.4.0 it can also translate the interface text of third-party **panels (CEP extensions) and plain-text JSX scripts**.
