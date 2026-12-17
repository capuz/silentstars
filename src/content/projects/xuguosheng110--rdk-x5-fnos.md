---
repo: "xuguosheng110/rdk-x5-fnos"
name: "rdk-x5-fnos"
description: "RDK X5 fnOS ARM household NAS integration, hardware media and BPU photos"
originalDescription: "RDK X5 fnOS ARM household NAS integration, hardware media and BPU photos"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xuguosheng110/rdk-x5-fnos"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-11T01:56:48Z"
lastCommitAt: "2026-12-17T11:29:06Z"
lastReleaseAt: "2026-11-23T13:34:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 55
maintainers: ["xuguosheng110", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac36dd221f854f5eab409a94cf211cf16ad24c6fc5f0a75c33f287847f0eaa72/xuguosheng110/rdk-x5-fnos"
---

File sharing · Smart photo albums · Media services · BPU / VPU hardware acceleration

## Download and Installation

For a first-time home NAS setup, it is recommended to choose the **v0.3.1 stable release** and a **standalone USB data disk**. To test TF single-card storage or Type-C flash connection, choose the preview release instead. **v0.3.3 has shown kernel crashes on reboot and is not currently recommended for everyday deployment.**

| Purpose | Download | Installation Notes |
| --- | --- | --- |
| Home NAS | [v0.3.1 stable](https://github.com/xuguosheng110/rdk-x5-fnos/releases/tag/v0.3.1) | [Standalone data disk](#稳定版安装) |
| Try TF single-card, flash connection | [v0.3.3 preview](https://github.com/xuguosheng110/rdk-x5-fnos/releases/tag/v0.3.3) | [Full-card installation](#完整版安装) · [Known boot failures](https://github.com/xuguosheng110/rdk-x5-fnos/blob/HEAD/BOOT-ERRATA.md) |
| Pre-assembled system, install acceleration module separately | [0.3.5 FPK](https://github.com/xuguosheng110/rdk-x5-fnos/releases/download/v0.3.3/fnos-x5-accel-0.3.5-runtime.fpk) | [Compatibility range and rollback](#加速模块) |
