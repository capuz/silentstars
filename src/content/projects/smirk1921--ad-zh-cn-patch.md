---
repo: "Smirk1921/AD-Zh-CN-Patch"
name: "AD-Zh-CN-Patch"
description: "Simplified Chinese localization patch for Antimatter Dimensions (Steam edition), version 0.3.8 community hotfix (WOFF2 fonts, third-party localization pack detection)"
originalDescription: "《反物质维度》Antimatter Dimensions Steam 版简体中文汉化补丁 0.3.8 社区热修版（WOFF2 字体、第三方汉化包识别）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Smirk1921/AD-Zh-CN-Patch"
language: "PowerShell"
languages: ["PowerShell", "JavaScript"]
languagePcts: [52, 43]
stars: 9
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 4
createdAt: "2026-09-26T16:57:29Z"
lastCommitAt: "2026-12-17T05:31:56Z"
lastReleaseAt: "2026-12-02T17:14:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 37
maintainers: ["Smirk1921"]
openGraphImageUrl: "https://opengraph.githubassets.com/f14c9bbc4b8aaa3313003800cf70d03ff82d01ecee39909236ef83c588471814/Smirk1921/AD-Zh-CN-Patch"
---

# Antimatter Dimensions Simplified Chinese Localization Patch (0.3.11 Community Hotfix)

This is a portable Simplified Chinese localization patch for the Steam Windows version of Antimatter Dimensions (game version 11.5, Build 16370635).

This repository builds on the upstream 0.3.2 patch and systematically organizes and repairs missing translations (see [本仓库的工作](#本仓库的工作) below). The patch includes Chinese text, Chinese fonts, and install/uninstall tools. It requires no Node.js, Python, or other software, and no internet connection.

The patch version number (`0.3.11`) is tied to this repository's payload revision. The installer treats the same version number as the same payload, so every change to `payload/zh-cn-catalog.js` increments this version number. This way, users with an older installed version can simply double-click `Install-Chinese.cmd` to upgrade automatically.

**This repository does not contain or distribute any game files.** The installer only replaces `resources/app.asar` in the game directory, and it verifies the game version and the hash of the original file first.
