---
repo: "modstart-lib/prochub"
name: "prochub"
description: "process managemer / Process management tool"
originalDescription: "process managemer / 进程管理工具"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/modstart-lib/prochub"
homepage: "https://open.tecmz.com/prochub?utm_source=github-prochub"
language: "Go"
languages: ["Go", "Vue"]
languagePcts: [60, 25]
topics: ["process-manager", "supervisord"]
stars: 25
forks: 5
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 4
createdAt: "2026-01-30T08:51:45Z"
lastCommitAt: "2026-12-01T09:04:12Z"
lastReleaseAt: "2026-11-11T06:54:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 61
maintainers: ["mzkeep"]
openGraphImageUrl: "https://opengraph.githubassets.com/f73a045fd9271be847dcb2ee2c81542febc0b3ca7f9d462ec4d988aa1c0e0d59/modstart-lib/prochub"
---

[English](#prochub) | [中文](https://github.com/modstart-lib/prochub/blob/HEAD/README.zh-CN.md)

# ProcHub

ProcHub is a desktop app for the background services you run while developing.
Point it at a command once: it starts that command on demand or at launch,
restarts it by policy when it dies, stops it cleanly, and keeps stdout and stderr
in rolling log files you can follow live. Go backend, Vue 3 window, one binary
per platform.

## Download

Installers for each platform are on the [releases page](https://github.com/modstart-lib/prochub/releases):

| Platform | Package |
| --- | --- |
| Windows | `.exe` for amd64 and arm64 |
| macOS | `.dmg` or `.zip` for Intel and Apple Silicon |
| Linux | `.AppImage` or `.deb` for amd64 and arm64 |

Process definitions, settings and logs live in the app data directory; the
settings page shows the exact path and opens it. Builds from `main` are published
as `snapshot-*` pre-releases, so pick a `v*` tag when you want a stable version.
Every release ships a `checksums.txt`.
