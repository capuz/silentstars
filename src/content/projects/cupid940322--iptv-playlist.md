---
repo: "cupid940322/iptv-playlist"
name: "iptv-playlist"
description: "Automatic IPTV live stream source updates (based on Guovin/iptv-api)"
originalDescription: "IPTV 直播源自动更新（基于 Guovin/iptv-api）"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/cupid940322/iptv-playlist"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 10
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-09-26T02:28:29Z"
lastCommitAt: "2026-12-19T09:27:34Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 50
maintainers: ["github-actions[bot]", "cupid940322"]
openGraphImageUrl: "https://opengraph.githubassets.com/dbb431b4809e109f356ef4439d36f4ef6f1102ebefbc137f38d9a1bdec2885e1/cupid940322/iptv-playlist"
---

# IPTV Live Stream Source Auto-Update

Based on the official daily-generated playlist from [Guovin/iptv-api](https://github.com/Guovin/iptv-api). GitHub Actions automatically fetches the latest version every day at 9:00 AM (Beijing time) and commits it to this repository.

The China channels from [eja.tv](https://eja.tv/?country=cn) are also scraped and updated automatically every day at 9:30 AM (Beijing time).

## Usage

### 1. Comprehensive playlist (about 1100+ channels)

Import any of the following links into a player (PotPlayer / VLC / TiviMate / DIYP, etc.):

```
https://raw.githubusercontent.com/cupid940322/iptv-playlist/main/result.m3u8
```

For networks in mainland China, the accelerated links are recommended (faster and more stable):

```
https://gh-proxy.com/https://raw.githubusercontent.com/cupid940322/iptv-playlist/main/result.m3u8
```

Or the jsDelivr CDN:

```
https://cdn.jsdelivr.net/gh/cupid940322/iptv-playlist@main/result.m3u8
```

### 2. eja.tv China channels (about 54)

```
https://raw.githubusercontent.com/cupid940322/iptv-playlist/main/china.m3u8
```

Accelerated link:
