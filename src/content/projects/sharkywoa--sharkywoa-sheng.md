---
repo: "SharkyWoA/SharkyWoA-sheng"
name: "SharkyWoA-sheng"
description: "Windows 11 ARM64 device integration, image builder, and unattended bring-up tooling for Xiaomi Pad 6S Pro (sheng, SM8550)"
readmeQualityOk: true
url: "https://github.com/SharkyWoA/SharkyWoA-sheng"
language: "Python"
languages: ["Python", "C"]
languagePcts: [35, 21]
stars: 13
forks: 7
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-27T18:15:28Z"
lastCommitAt: "2026-12-05T12:30:05Z"
lastReleaseAt: "2026-12-05T12:17:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 90
undervaluedScore: 44
maintainers: ["rponeawa"]
openGraphImageUrl: "https://opengraph.githubassets.com/00be37607eb709ddb23958376165c8bc3afe175c0b2adf9d8574ae74ce73d893/SharkyWoA/SharkyWoA-sheng"
---

# SharkyWoA-sheng — Windows 11 26H2 ARM64 for Xiaomi Pad 6S Pro 12.4 (`sheng`, SM8550)

Modular open-source UEFI (**Sharky Boot Menu**), ACPI, signed ARM64 kernel drivers, native GPU/Video UMDs, and a **one-click Dual-Boot / Single-Boot Windows 11 26H2 ARM64 installer** (`.sh` for macOS/Linux) for the Xiaomi Pad 6S Pro 12.4 (`sheng`, Qualcomm SM8550 / Adreno 740).

> **Only prerequisite:** bring your own **Windows 11 26H2 ARM64 ISO**.

> **Caution**
>
> **分发声明：请勿将本项目及其发布文件发布或转载至酷安，严禁使用任何中国的网盘进行分发。**

## Cloning with Submodules

The Adreno 740 graphics stack is split into 4 modular repositories under [`SharkyWoA`](https://github.com/SharkyWoA) and linked into this main repository via git submodules under `drivers/adreno740/`:

```bash
git clone --recurse-submodules https://github.com/SharkyWoA/SharkyWoA-sheng.git
```

## One-Click Installer (Dual-Boot or Single-Boot)

- **macOS / Linux**:
  ```bash
  ./installer/install.sh
  ```
