---
repo: "doolan-oss/crealityscan-linux-compat"
name: "crealityscan-linux-compat"
description: "Unofficial CrealityScan setup for Linux, with a Creality Pika USB camera bridge and native capture/replay tools."
readmeQualityOk: true
url: "https://github.com/doolan-oss/crealityscan-linux-compat"
language: "Python"
languages: ["Python", "C"]
languagePcts: [54, 33]
stars: 13
forks: 9
openIssues: 5
closedIssues: 3
watchers: 0
contributors: 6
recentReleases: 6
createdAt: "2026-10-20T11:19:16Z"
lastCommitAt: "2026-12-29T10:27:54Z"
lastReleaseAt: "2026-12-29T10:01:51Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 77
undervaluedScore: 39
maintainers: ["doolan-oss", "swojtczak", "mjun"]
openGraphImageUrl: "https://opengraph.githubassets.com/c70abb2f93ffb4cefad8d5927e4fb3569e4e44550eb96464e6e11033b5276094/doolan-oss/crealityscan-linux-compat"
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
