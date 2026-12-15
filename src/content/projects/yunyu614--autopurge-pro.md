---
repo: "yunyu614/AutoPurge-Pro"
name: "AutoPurge-Pro"
description: "Android ARM64 Root cleanup and storage management module | App cache and system junk scanning | Large file and duplicate file analysis | APK/XAPK/APKS/APKM management | Scheduled APK cleanup | WebUI management"
originalDescription: "Android ARM64 Root 清理与存储管理模块｜应用缓存与系统垃圾扫描｜大文件与重复文件分析｜APK/XAPK/APKS/APKM 管理｜定时 APK 清理｜WebUI 管理"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yunyu614/AutoPurge-Pro"
language: "Shell"
languages: ["Shell", "C", "JavaScript"]
languagePcts: [34, 27, 21]
topics: ["android", "apatch", "c", "cleaner", "kernelsu", "magisk", "root", "shell", "storage", "webui"]
stars: 33
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-02T06:41:03Z"
lastCommitAt: "2026-12-15T09:57:49Z"
lastReleaseAt: "2026-12-03T11:06:29Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 41
maintainers: ["yunyu614"]
openGraphImageUrl: "https://opengraph.githubassets.com/071a75052e8c9c14a5a511c906cae6ad454f7b4a44093dbc72250bc30549ccca/yunyu614/AutoPurge-Pro"
---

# AutoPurge Pro

  **Android ARM64 Root cleanup and storage management module**

  [Latest release](https://github.com/yunyu614/AutoPurge-Pro/releases/latest) ·
  [Module description](https://github.com/yunyu614/AutoPurge-Pro/blob/HEAD/MODULE_DESCRIPTION.md) ·
  [Issues](https://github.com/yunyu614/AutoPurge-Pro/issues) ·
  [Changelog](https://github.com/yunyu614/AutoPurge-Pro/blob/HEAD/CHANGELOG.md)

---

## Project overview

AutoPurge Pro is a cleanup and storage management module for Android ARM64 rooted devices. Install the module ZIP through a root manager, and operate it from the WebUI in the module manager. It consists of a Shell control layer, a C native scanning/cleanup engine, and a WebUI.

The project is built on the core principles of **separating scanning from deletion, strict path restrictions, secondary verification, and symlink protection**. Content found by scanning is not automatically deletable; only candidates that pass the corresponding safety policy have deletion operations enabled.
