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
stars: 27
forks: 19
openIssues: 3
closedIssues: 18
watchers: 0
contributors: 19
recentReleases: 10
createdAt: "2026-10-23T09:12:12Z"
lastCommitAt: "2026-12-14T09:40:15Z"
lastReleaseAt: "2026-10-29T05:01:20Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 97
undervaluedScore: 55
maintainers: ["github-actions[bot]", "LingCore", "TerryTeng-TTG"]
openGraphImageUrl: "https://opengraph.githubassets.com/a8171c90e7a616d9e00082d96155668050803b39e46429a2113cfa1fe2ce5809/LingCore/WinShun-plugins"
discussionCount: 0
---

# Win顺 Plugin Library

The plugin library supports the “unreviewed native plugins” category, with a minimum client version of Win顺 0.22.0. Community exe/dll packages are clearly marked as unreviewed, and installation and every update require user confirmation. For submission steps, see [CONTRIBUTING](https://github.com/LingCore/WinShun-plugins/blob/HEAD/CONTRIBUTING.md).

[Win顺](https://github.com/LingCore/WinShun) (WinShun) is a search launcher for Windows. Its plugins can add keyword commands to the search box. This is the directory of official and community plugins: the source code and release packages of community plugins live in their authors' own GitHub repositories, while the source code of official plugins is in the main Win顺 repository and their release packages are in this repository. Each plugin gets one entry here, `plugins/<id>.json`, which specifies where to download it and the file's sha256. The Win顺 plugin library reads the list generated from these entries.
