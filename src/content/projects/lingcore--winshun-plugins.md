---
repo: "LingCore/WinShun-plugins"
name: "WinShun-plugins"
description: "Win顺 (WinShun) community plugin repository · Community plugins for WinShun"
originalDescription: "Win顺 (WinShun) 社区插件仓库 · Community plugins for WinShun"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/LingCore/WinShun-plugins"
language: "Python"
languages: ["Python", "C#"]
languagePcts: [70, 30]
topics: ["launcher", "plugins", "windows", "winshun", "winshun-plugin"]
stars: 18
forks: 12
openIssues: 4
closedIssues: 16
watchers: 0
contributors: 13
recentReleases: 10
createdAt: "2026-10-23T09:12:12Z"
lastCommitAt: "2026-12-02T09:26:32Z"
lastReleaseAt: "2026-10-29T05:01:20Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 96
undervaluedScore: 58
maintainers: ["github-actions[bot]", "LingCore", "ra9fael"]
openGraphImageUrl: "https://opengraph.githubassets.com/63a722556db0c469ece5a11f6318ab141627529e60a8bed1265c29e213aabdab/LingCore/WinShun-plugins"
discussionCount: 0
---

# Win顺 Plugin Library

The plugin library supports the "unreviewed native plugins" category, with a minimum client version of Win顺 0.22.0. Community exe/dll packages are clearly marked as unreviewed, and installation and each update require user confirmation. For submission steps, see [CONTRIBUTING](https://github.com/LingCore/WinShun-plugins/blob/HEAD/CONTRIBUTING.md).

[Win顺](https://github.com/LingCore/WinShun) (WinShun) is a search launcher for Windows. Its plugins add keyword commands to the search box. This repository is the directory of official and community plugins: the source code and release packages for community plugins are kept in their authors' own GitHub repositories, while the source code for official plugins is in the main Win顺 repository and their release packages are in this repository. This repository has one entry per plugin, `plugins/<id>.json`, which specifies where to download it and the file's sha256. The Win顺 plugin library reads the list generated from these entries.
