---
repo: "doolan-oss/crealityscan-linux-compat"
name: "crealityscan-linux-compat"
description: "Unofficial CrealityScan setup for Linux, with a Creality Pika USB camera bridge and native capture/replay tools."
readmeQualityOk: true
url: "https://github.com/doolan-oss/crealityscan-linux-compat"
language: "Python"
languages: ["Python", "C"]
languagePcts: [60, 29]
stars: 14
forks: 9
openIssues: 5
closedIssues: 3
watchers: 0
contributors: 6
recentReleases: 7
createdAt: "2026-10-20T11:19:16Z"
lastCommitAt: "2026-12-29T22:53:22Z"
lastReleaseAt: "2026-12-29T11:17:10Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 78
undervaluedScore: 40
maintainers: ["doolan-oss", "swojtczak", "mjun"]
openGraphImageUrl: "https://opengraph.githubassets.com/df896d1bcd32de29c6b93591385b065dc1f0d9af02cc0ffa81acdf7018b80080/doolan-oss/crealityscan-linux-compat"
---

# CrealityScan on Linux — community Pika support

Run **CrealityScan 4.3.5** (or 4.3.3, 4.3.2) with a **Creality Pika** scanner on Linux (other
Creality scanners: [see below](#other-creality-scanners)). The app runs
in Wine inside a sandbox, opens as normal desktop windows, and saves your scans
to an ordinary `Documents/CrealityScan` folder. This is an unofficial,
experimental community project; you supply the CrealityScan installer yourself.

Tested on CachyOS with an AMD RX 6800 XT (ROCm OpenCL) on KDE Plasma. A user
also reports setup and the GPU check passing on TUXEDO OS with an NVIDIA T600
laptop GPU. Scanning with CrealityScan 4.3.3 works for a user on Kubuntu 26.10.
CrealityScan 4.3.5 installs, passes the GPU check and starts with an NVIDIA RTX
5060 laptop GPU; scanning with 4.3.5 is not yet reported. Other distributions
and GPUs may work but are untested; read [LIMITATIONS.md](https://github.com/doolan-oss/crealityscan-linux-compat/blob/HEAD/docs/LIMITATIONS.md)
before relying on it.
