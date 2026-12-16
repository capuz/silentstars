---
repo: "RaulCapelaru/WinRepairKit"
name: "WinRepairKit"
description: "Free, open-source Windows 10/11 repair toolkit (DISM, SFC, Windows Update and network reset), written in Rust with an egui GUI."
readmeQualityOk: true
url: "https://github.com/RaulCapelaru/WinRepairKit"
language: "Batchfile"
languages: ["Batchfile"]
languagePcts: [100]
topics: ["dism", "egui", "repair", "rust", "sfc", "windows", "windows-10", "windows-11"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 1
createdAt: "2025-11-20T12:38:15Z"
lastCommitAt: "2026-12-16T16:23:04Z"
lastReleaseAt: "2026-12-16T16:16:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 50
maintainers: ["RaulCapelaru", "qwen-intl"]
openGraphImageUrl: "https://opengraph.githubassets.com/f76704a2ee354af4d24e871aa56418887536fa2766191cb85fe351d754098c90/RaulCapelaru/WinRepairKit"
---

# WinRepairKit

English | [Română](https://github.com/RaulCapelaru/WinRepairKit/blob/HEAD/README.ro.md)

Free, open-source repair toolkit for **Windows 10 / 11**, written in Rust. One small `.exe`, no installer, no telemetry.

## Features
- **Quick scan**: DISM CheckHealth and ScanHealth, changes nothing
- **Full repair**: DISM RestoreHealth, then SFC /scannow
- **Repair + cleanup**: adds component store cleanup and a read-only disk check
- **Windows Update reset**: stops update services, renames `SoftwareDistribution` and `catroot2`, restarts services
- **Network reset**: flush DNS, Winsock reset, IP stack reset
- Live console and real progress bar, restore point before repairs, logs saved to `Desktop\WinRepairKit_Logs`
- English and Romanian, auto-detected (switch in the sidebar)

## Download
Get `WinRepairKit.exe` from the [latest release](https://github.com/RaulCapelaru/WinRepairKit/blob/HEAD/../../releases/latest). The exe asks for Administrator rights when it starts.

Windows SmartScreen may warn about an unsigned app: click **More info**, then **Run anyway**. You can verify the download against `SHA256SUMS.txt` from the release:
