---
repo: "UniXNU/UniXNU-fuxi"
name: "UniXNU-fuxi"
description: "Xiaomi 13 (fuxi, SM8550) iOS 27 device repository for UniXNU"
readmeQualityOk: true
url: "https://github.com/UniXNU/UniXNU-fuxi"
language: "C++"
languages: ["C++", "C"]
languagePcts: [47, 34]
stars: 43
forks: 22
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-12-23T09:09:40Z"
lastCommitAt: "2026-12-28T22:28:42Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 79
undervaluedScore: 32
maintainers: ["rponeawa"]
openGraphImageUrl: "https://opengraph.githubassets.com/ad76a52087d4ab570cd7d403a2392debf0e745adf060071457bd4cac2489f08f/UniXNU/UniXNU-fuxi"
---

# UniXNU fuxi

Part of [UniXNU](https://github.com/UniXNU/UniXNU). Xiaomi 13 (`fuxi`, SM8550), built on [UniXNU-sm8550-common](https://github.com/UniXNU/UniXNU-sm8550-common) and [uefi-fuxi](https://github.com/UniXNU/uefi-fuxi).

Target: **iOS 27.0.1 (`24A446`, V57AP)** — 16 KiB CPU / 4 KiB GPU hybrid, `NativeMetal`, locked 120 Hz DPU 9.0 UBWC 4.0 scanout, pure-kernel audio/haptics/camera/sensors/baseband, and `AppleAuthStore`.

## Build & Boot

1. Run `.github/workflows/package.yml` (`macos-26`, `ram=12gb`; optional `root_image=true` for first-time `userdata-root-sparse.img` generation). Official HyperOS firmware inputs are extracted automatically.
2. First install (12+256 GB LUN 0 `userdata`):
   ```sh
   fastboot flash userdata userdata-root-sparse.img
   fastboot reboot bootloader
   ```
3. Boot:
   ```sh
   fastboot boot boot.img
   ```

Subsystem status and hardware verification records are maintained in [porting.toml](https://github.com/UniXNU/UniXNU-fuxi/blob/HEAD/porting.toml).
