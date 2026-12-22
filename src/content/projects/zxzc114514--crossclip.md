---
repo: "zxzc114514/CrossClip"
name: "CrossClip"
description: "CrossClip — Windows ⇄ Android LAN clipboard sync (Rust + Kotlin, AES-256-GCM encryption, Shizuku root-free background writing)"
originalDescription: "CrossClip — Windows ⇄ Android 局域网剪贴板互通（Rust + Kotlin，AES-256-GCM 加密，Shizuku 免 root 后台写入）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zxzc114514/CrossClip"
language: "Kotlin"
languages: ["Kotlin", "Rust"]
languagePcts: [73, 27]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-09-04T08:51:10Z"
lastCommitAt: "2026-12-22T12:49:12Z"
lastReleaseAt: "2026-12-22T12:36:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 67
undervaluedScore: 27
maintainers: ["zxzc114514"]
openGraphImageUrl: "https://opengraph.githubassets.com/d80e980e84acc4c9a3d26a17aba87b368dad30df7591fd15a3a9fbb5ddb8ee66/zxzc114514/CrossClip"
---

# CrossClip

A lightweight, low-disruption plain-text clipboard sync tool for Windows and Android. It only syncs text, code, and links (not images or files). It supports direct connections on the same LAN, and it can also work with Tailscale or your own HTTPS tunneling, so transfers keep working seamlessly when you switch networks on the go.

## Download and Version Notes

Go to [Releases](https://github.com/zxzc114514/CrossClip/releases/latest) to download the latest version (currently `v2.1.1`):

- **Windows desktop**: `CrossClip.exe` (about `656 KB`, a single Rust file that needs no installation; it runs resident in the background using only about `2.8 MB` of memory, with near-zero CPU usage at idle)
- **Android phone**: `CrossClip.apk` (`v2.1.1` / `versionCode 25`, trimmed and compressed with R8 to about `2.45 MB`, offline QR scanning, does not depend on Google services)
