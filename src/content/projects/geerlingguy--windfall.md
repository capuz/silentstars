---
repo: "geerlingguy/windfall"
name: "windfall"
description: "A modern Metal AMD/Nvidia driver for macOS on Arm"
readmeQualityOk: true
url: "https://github.com/geerlingguy/windfall"
homepage: "http://windfall.jeffgeerling.com/"
language: "C++"
languages: ["C++", "C", "Objective-C"]
languagePcts: [36, 30, 21]
stars: 94
forks: 5
openIssues: 15
closedIssues: 31
watchers: 1
contributors: 5
recentReleases: 1
createdAt: "2026-12-21T05:44:37Z"
lastCommitAt: "2026-12-29T17:05:18Z"
lastReleaseAt: "2026-12-29T04:53:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 34
maintainers: ["claude", "geerlingguy"]
openGraphImageUrl: "https://opengraph.githubassets.com/ae198932dce6e3c603306aaf7d4aa6a94c8ee8ba9966126ee59506134c8352f9/geerlingguy/windfall"
---

# Windfall

A modern Metal AMD/Nvidia driver for macOS on Arm.

## Compatibility

| | RX 460 | RX 580 | RX 6700 XT | PRO W7700 | RX 9070 XT | RTX 3060 | RTX PRO 6000 Blackwell |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Raspberry Pi 5 | ✅ | ✅ | ✅ | ✅ | ✅ | Untested | Untested |
| Ampere Altra | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| M4 Mac mini | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | Untested |

Other cards may work but are not yet verified.

| Card | Chip | PCI ID (1002:) | Expected |
|---|---|---|---|
| RX 470, 480, 570, 590 | Polaris 10, 20, 30 | 67df | Should work |
| RX 560 | Polaris 21 | 67ef, 67ff | Should work |
| RX 540, 550 | Polaris 12 | 6980-699f | Might work |
| RX 6700, 6750 XT | Navi 22 | 73df | Should work |
| RX 6600, 6650 XT | Navi 23 | 73ff, 73ef | Needs driver changes |
| RX 6800, 6900 XT, 6950 XT | Navi 21 | 73bf, 73af, 73a5 | Needs driver changes |
| RX 6400, 6500 XT | Navi 24 | 743f | Needs driver changes |
| RX 7700 XT, 7800 XT | Navi 32 | 747e | Needs driver changes |
| RX 9070 | Navi 48 | 7550 | Should work |
