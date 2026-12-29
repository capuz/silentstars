---
repo: "zhaokelei/gnss-link"
name: "gnss-link"
description: "LAN/Bluetooth GPS Sharing & Mock Location Android App"
originalDescription: "局域网/蓝牙 GPS 共享与模拟定位 | LAN/Bluetooth GPS Sharing & Mock Location Android App"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zhaokelei/gnss-link"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [98]
topics: ["android", "bluetooth", "gnss", "gps", "lan", "location-sharing", "mock-location", "udp", "gnss-bridge", "gps-sharing"]
stars: 13
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-17T11:54:17Z"
lastCommitAt: "2026-12-29T17:49:50Z"
lastReleaseAt: "2026-11-24T08:02:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 52
maintainers: ["zhaokelei", "Paramecium-max"]
openGraphImageUrl: "https://opengraph.githubassets.com/f486e906230e8494df3e0187535589dd93a44e168a4f87b0a268dca0339d4030/zhaokelei/gnss-link"
---

# GNSS Link — LAN GPS Sharing / Mock Location

## Current Version 1.4.8

For phones, tablets, and car head units. Compatible with Android 4.4 (API 19) through the latest Android. Main capabilities:

**Location Sharing & Injection**
- **Three-link sharing**: LAN UDP (default 7007) / Android Bluetooth RFCOMM / generic Bluetooth BLE (interoperable with iOS). Automatic discovery is on by default.
- **Automatic interconnection (router / phone hotspot / car head unit hotspot)**: Both ends actively search. Detection methods are subnet-directed broadcast, direct gateway probe (x.x.x.1), and a network-wide broadcast fallback. Unicast to the last peer is tried first. While disconnected, a probe round runs every 1.2 seconds. Once connected, broadcasting stops automatically to save power. If the peer changes its IP, it can still be found automatically.
- **QR code connection**: Supports the "sender scans receiver (car head unit)" direction. The QR code carries a role field. After scanning, the address, port, and room code are filled in automatically and the connection starts.
