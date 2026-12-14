---
repo: "yunyu614/AutoPurge-Pro"
name: "AutoPurge-Pro"
description: "Android Root Intelligent Cleanup and File Organization Tool | WebUI Visual Management | Rule Control | Automatic Archiving | Scheduled Tasks | KernelSU / APatch / Magisk"
originalDescription: "Android Root 智能清理与文件整理工具｜WebUI 可视化管理｜规则控制｜自动归档｜定时任务｜KernelSU / APatch / Magisk"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/yunyu614/AutoPurge-Pro"
language: "Shell"
languages: ["Shell", "C", "JavaScript"]
languagePcts: [38, 25, 20]
topics: ["android", "apatch", "cleaner", "kernelsu", "magisk", "module", "root", "shell", "webui"]
stars: 31
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-02T06:41:03Z"
lastCommitAt: "2026-12-14T10:05:57Z"
lastReleaseAt: "2026-12-03T11:06:29Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 41
maintainers: ["yunyu614"]
openGraphImageUrl: "https://opengraph.githubassets.com/b078a05ea939fd1f66401c872d61e3a899f5284ab09a6c8ed44fae0fdd9a003c/yunyu614/AutoPurge-Pro"
---

# AutoPurge Pro

  **Android Root Cleanup Module · Security Scanning · Storage Analysis**

---

## Project Positioning

**AutoPurge Pro is a module installed in root module managers such as KernelSU, not a standalone Android APK application.**

The project is installed via module ZIP. The shell background, C native scanning engine, and WebUI are all contained within the module, with the runtime environment and permissions provided by the root module manager. The project does not require a separate companion APK, and does not include an Android Studio / Gradle APK application project.

## Four Main Entry Points

- **Home**: device and module status, cleanup overview, service status.
- **Cleanup**: app caches, system junk, uninstall leftover candidates.
- **Files**: shared storage space analysis, file type statistics, large file ranking, and read-only discovery of installation package files.
- **Me**: rules, scheduled tasks, logs, appearance, and module information.
