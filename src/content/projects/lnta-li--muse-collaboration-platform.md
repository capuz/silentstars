---
repo: "Lnta-Li/muse-collaboration-platform"
name: "muse-collaboration-platform"
description: "Multi-AI collaboration platform · Muse desktop workbench: multi-account sessions, collaboration hub, quota viewing, local password vault (Electron / Windows)"
originalDescription: "多 AI 协作平台 · Muse 桌面工作台：多账号会话、协作中心、额度查看、本地密码箱（Electron / Windows）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Lnta-Li/muse-collaboration-platform"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [91]
stars: 29
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-24T01:43:04Z"
lastCommitAt: "2026-12-31T11:26:05Z"
lastReleaseAt: "2026-12-31T11:28:29Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 80
undervaluedScore: 43
maintainers: ["Lnta-Li", "LNTA"]
openGraphImageUrl: "https://opengraph.githubassets.com/a29fd519cebdf58d68653e5c14bf018381b11dee0df50b9f2faeabc0d8f27725/Lnta-Li/muse-collaboration-platform"
---

# Multi-AI Collaboration Platform · Muse Desktop Workbench V1.7.46

An Electron desktop application for Windows 10 / 11. Up to 10 members can be enabled, each using its own persistent partition. The primary account is fixed. Daily work is done on the native Muse page, and collaboration between members uses the official Muse Network.

## Start Here

- **Portable version** Extract the entire release package and double-click `多AI协作平台.exe`. The other files in the same directory must be kept to run it.
- **Source version** Install Node.js 24, run `npm ci` in the `desktop` directory, then return to the project root and double-click [打开协作工作台.cmd](https://github.com/Lnta-Li/muse-collaboration-platform/blob/HEAD/打开协作工作台.cmd). If full dependencies are already installed, launch directly. The launch script prefers the renamed in-project version and falls back to standard Electron if it is missing.
- **Updating** Save drafts first and exit the old version normally. Old and new versions share data under the same Windows user and run as a single instance. The app restores the last window, tabs, order, and pages. Closing a tab keeps you logged in. Removed members can be restored from "Removed".
