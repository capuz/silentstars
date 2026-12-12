---
repo: "Hakka128/diskdrift"
name: "diskdrift"
description: "A fast, local-first disk growth debugger that shows what got big over time."
readmeQualityOk: true
url: "https://github.com/Hakka128/diskdrift"
language: "Rust"
languages: ["Rust"]
languagePcts: [79]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-09-08T23:05:53Z"
lastCommitAt: "2026-12-12T21:24:07Z"
lastReleaseAt: "2026-12-12T17:07:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 45
maintainers: ["Hakka128"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7eae7390aa8b1cd2ac7b273d6befcb914b790ded64994bba863958de429d0d0/Hakka128/diskdrift"
---

# DiskDrift

**Find what's quietly growing on your disk.**

Disk analyzers tell you what's big.
**DiskDrift tells you what got big.**

*A fast, local-first disk growth debugger that shows what got big over time.*

**Documentation:** English | [简体中文](https://github.com/Hakka128/diskdrift/blob/HEAD/docs/README.zh-CN.md)

---

## Download

For Windows, from the [latest release](https://github.com/Hakka128/diskdrift/releases/latest):

| | File | |
|---|---|---|
| **Desktop app** | `DiskDrift_<version>_x64-setup.exe` | Installs for the current user, no administrator rights. Interface in Simplified Chinese. |
| **Command-line tool** | `diskdrift-v<version>-x86_64-pc-windows-msvc.zip` | A single `diskdrift.exe` to run from a terminal. |

Both use the same local database, so snapshots taken with one show up in the
other. The installer is not code-signed: if Windows SmartScreen warns, choose
"More info", then "Run anyway". Details: [Desktop app](#desktop-app),
[Installation](#installation).

The desktop app's overview, here with sample data:
