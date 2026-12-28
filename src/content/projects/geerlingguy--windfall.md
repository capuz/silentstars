---
repo: "geerlingguy/windfall"
name: "windfall"
description: "A modern Metal AMD/Nvidia driver for macOS on Arm"
readmeQualityOk: true
url: "https://github.com/geerlingguy/windfall"
language: "C++"
languages: ["C++", "C", "Objective-C"]
languagePcts: [34, 33, 20]
stars: 87
forks: 5
openIssues: 14
closedIssues: 26
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-12-21T05:44:37Z"
lastCommitAt: "2026-12-28T14:39:57Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 30
maintainers: ["claude", "geerlingguy"]
openGraphImageUrl: "https://opengraph.githubassets.com/f3e50a73ec8004ae688df573b2a5398c756898f39b1fb28f05c9950d4496b785/geerlingguy/windfall"
---

# Windfall

A modern Metal AMD/Nvidia driver for macOS on Arm.

## Compatibility

| | RX 460 | RX 580 | RX 6700 XT | PRO W7700 | RX 9070 XT | RTX 3060 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| Raspberry Pi 5 | ✅ | ✅ | ✅ | ✅ | Untested | Untested |
| Ampere Altra | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| M4 Mac mini | Untested | Untested | Untested | Untested | ✅ | Untested |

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
