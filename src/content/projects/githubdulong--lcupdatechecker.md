---
repo: "githubdulong/LCUpdateChecker"
name: "LCUpdateChecker"
description: "LiveContainer app update checker plugin (AltSource / GitHub / local sources, in-plugin updates, desktop pet, SideStore+LiveContainer backup)"
originalDescription: "LiveContainer 已安装 App 更新检测插件（AltSource / GitHub / 本地源，插件内更新，桌面宠物，SideStore+LiveContainer 备份）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/githubdulong/LCUpdateChecker"
language: "Objective-C"
languages: ["Objective-C"]
languagePcts: [98]
stars: 155
forks: 3
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-18T04:20:20Z"
lastCommitAt: "2026-12-22T08:53:39Z"
lastReleaseAt: "2026-12-18T16:25:08Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 60
undervaluedScore: 25
maintainers: ["githubdulong"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a6a8e5f5710a7e6f4220a1fbbb560f71a90562bc8c92b146367e30ef21407d7/githubdulong/LCUpdateChecker"
---

> **English Introduction**  
> LCUpdateChecker is a tweak for LiveContainer that detects updates for installed apps from AltSources, GitHub Releases, or local IPA/source files. It adds iOS-style icon badges, downloads IPAs inside the tweak and hands them to LiveContainer for installation, provides a draggable animated desktop pet with multi-finger triggers, supports a full Chinese / English UI, includes SideStore+LiveContainer backup (disabled by default), and can update itself from this repository's latest GitHub Release.

## Project Overview

LCUpdateChecker is an update checker plugin (Tweak, unsigned `dylib`) that runs inside **LiveContainer**. It reads the apps installed in LiveContainer and compares their versions against AltStore sources, GitHub Releases, or local IPA / local source JSON files. When an update is available, it shows icon badges, system notifications, and desktop pet reminders, and it can download IPAs directly within the plugin and hand them to LiveContainer for installation.
