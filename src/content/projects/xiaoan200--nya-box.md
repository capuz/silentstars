---
repo: "xiaoan200/nya-box"
name: "nya-box"
description: "A simple lsp module framework"
originalDescription: "一个简易的lsp模块框架"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiaoan200/nya-box"
language: "Kotlin"
languages: ["Kotlin", "Java"]
languagePcts: [78, 20]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 7
createdAt: "2026-12-05T14:27:15Z"
lastCommitAt: "2026-12-27T18:27:46Z"
lastReleaseAt: "2026-12-27T16:05:27Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 52
maintainers: ["xiaoan200", "inknb"]
openGraphImageUrl: "https://opengraph.githubassets.com/2679fff75be2ce7b7e57f5dc284144d7bb537b43a2219771c860e8c6d1057c8c/xiaoan200/nya-box"
---

# 喵盒

A root-free Android app container. Current version **1.0.1 (92)**, package name `io.box.nya`. Fixes module Context identity and module settings save validation issues.

## Usage

1. Open the “Apps” or “Modules” page and tap **Import APK**. In the file manager, directly select a single APK, APKS, XAPK, or unencrypted APKM file, without renaming or extracting. Multi-APK imports require Android 16 or later. You can also import a full set from installed apps, or select multiple original APKs from the same set. Do not mix archives and APKs. Encrypted files, OBB, extra resource packs installed alongside the app, and isolated split packages are not supported.
2. To use a module, turn on the module switch and check the target apps under “Set scope”. Legacy declaring `82+` is equivalent to minimum level 82. Isolated feature packages are not supported yet.
3. On the “Apps” page, tap **Launch**. After changing a module switch or scope, you need to restart the target app.
4. The search button at the top finds imported items by name or package name. The moon button switches between light and dark themes. “Settings → Theme settings” lets you adjust colors and scaling.
5.
