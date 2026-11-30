---
repo: "wucongkai/uu-remote-macos-network-fix"
name: "uu-remote-macos-network-fix"
description: "Troubleshooting notes and a Python local-proxy fix script for UU Remote failing to connect on specific macOS networks"
originalDescription: "UU 远程在 macOS 特定网络下无法连接的排查记录与 Python 本机代理修复脚本"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/wucongkai/uu-remote-macos-network-fix"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-16T09:21:37Z"
lastCommitAt: "2026-11-30T15:16:07Z"
lastReleaseAt: "2026-11-30T15:20:39Z"
status: "thriving"
tags: []
healthScore: 61
undervaluedScore: 13
maintainers: ["wucongkai"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ca2524338b81917bfff8d9af2a8e9e981a31ce7986f45161820debcafe39af3/wucongkai/uu-remote-macos-network-fix"
---

# UU Remote Connection Fix (Hangzhou Dianzi University campus network)

This fixes UU Remote not working properly after connecting to the **Hangzhou Dianzi University (HDU) campus network**. **Both macOS and Windows are affected, and both are supported.**

> The repository name contains `macos` because the investigation and first version were done on macOS. It now provides both a **macOS / Windows desktop client (UU Connection Assistant)** and a cross-platform Python command-line script.

## What problem this solves

After connecting to the Hangzhou Dianzi University campus network (wired or Wi-Fi), **both macOS and Windows devices may be unable to use UU Remote properly**. The client shows "Unable to connect to the server, please check network status or configuration." Switching to another network, such as a phone hotspot, lets it work normally.
