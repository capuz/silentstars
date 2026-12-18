---
repo: "zzgpy1/ITV"
name: "ITV"
description: "Fully automatic IPTV source collection, detection and integration"
originalDescription: "全自动IPTV源采集、检测及整合"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/zzgpy1/ITV"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 18
forks: 22
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-24T08:50:58Z"
lastCommitAt: "2026-12-18T05:41:37Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 70
undervaluedScore: 55
maintainers: ["github-actions[bot]", "zzgpy1"]
openGraphImageUrl: "https://opengraph.githubassets.com/998ce9bf54666d39d73f15b2538509a4ae744ca4d17e362a7ef11abae79653aa/zzgpy1/ITV"
---

# IPTV Smart Organization Platform
A fully automatic IPTV live stream source collection, speed testing, validation, classification and autonomous management platform.
Runs on a schedule via GitHub Actions, requires no server, and is free forever.
#

## ✨ Features
- Multi-source aggregation – automatically pulls 10+ public IPTV sources, parses M3U / TXT, and intelligently deduplicates.
- Dual verification – fast HTTP probing + deep ffmpeg validation, filtering invalid, ad, and blacklisted URLs.
- Smart classification – automatically groups channels into CCTV, satellite TV, local (provincial), and Hong Kong/Macau/Taiwan; supports custom ordering via demo.txt.
- Fixed-source protection – preset high-quality sources; the system can auto-optimize (selecting the lowest-latency backup source), or lock sources to prohibit replacement.
- Autonomous mode – new sources first enter a candidate pool and are promoted to stable sources only after passing multiple verifications (success rate, latency), forming a “discover–verify–promote” closed loop.
- Multiple output formats – generates tv.m3u, tv.txt, tv_multi.m3u, channels.json, tv_lite.m3u.
