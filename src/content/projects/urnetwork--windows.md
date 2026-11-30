---
repo: "urnetwork/windows"
name: "windows"
description: "Windows app"
readmeQualityOk: true
url: "https://github.com/urnetwork/windows"
language: "C++"
languages: ["C++", "Go"]
languagePcts: [78, 21]
stars: 18
forks: 5
openIssues: 2
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 3
createdAt: "2026-07-11T04:49:17Z"
lastCommitAt: "2026-11-30T08:08:33Z"
lastReleaseAt: "2026-11-29T04:20:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 49
maintainers: ["xcolwell", "bitprecipice"]
openGraphImageUrl: "https://opengraph.githubassets.com/d32ed564ac00cc5702d0ce1ad9042a2a5b96270f293ea8a6693cd560e669b20b/urnetwork/windows"
---

# URnetwork for Windows

Native Windows 10 21H2+ / Windows 11 client for x64 and ARM64. A WinUI 3 tray
app drives a privileged Windows service that owns the VPN tunnel; both embed
the URnetwork SDK (the cgo C ABI + C++ wrapper from `sdk/cgo`).

## Download

Release MSIs (`URnetwork-<version>-x64.msi`, `URnetwork-<version>-arm64.msi`)
are attached to this repository's stable releases, with `SHA256SUMS` and its
signature beside them. The newest release is at
https://github.com/urnetwork/windows/releases/latest, and it can be minutes
old. When you install by hand, prefer the
newest one that has been out for a day, which is what the updater offers: the
releases page dates each release, and the developer screen's update line names
the one offered.
