---
repo: "ShikinChen/redroid_lineage_rockchip"
name: "redroid_lineage_rockchip"
description: "Based on lineage-22.2, combined with redroid and remote-android, ported to the Orange Pi 5 Max. In theory, it can run on any board with an rk3588 chip."
originalDescription: "基于 lineage-22.2 结合redroid和remote-android进行移植到香橙派 Pi 5 Max,理论上只要是 rk3588 芯片的板子都可以运行"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ShikinChen/redroid_lineage_rockchip"
language: "Shell"
languages: ["Shell"]
languagePcts: [88]
topics: ["android", "aosp", "lineage", "lineageos", "redroid"]
stars: 8
forks: 3
openIssues: 2
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2025-03-24T08:39:29Z"
lastCommitAt: "2026-12-17T05:27:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 68
undervaluedScore: 41
maintainers: ["ShikinChen"]
openGraphImageUrl: "https://opengraph.githubassets.com/ed2512ae0bc3a909d16f858fd6223fae22972478ff0c95ec2a1673f995500788/ShikinChen/redroid_lineage_rockchip"
---

# Running LineageOS redroid on Orange Pi 5 Max

## LineageOS 22.2 (Android 15, RK3588)

Building and packaging are done on a Linux build machine, and the Docker container runs on the ARM64 development board. If you already have an image archive, you can start from step 2 directly; if a container is already running, you can skip to step 4.

### 1. Sync source code and build (Linux build machine)

Run this in the project root directory. The first sync requires Git, Git LFS, and a working Android build environment. If the source code already exists and you only need an incremental build, skip the sync.

```bash
./repo_redroid_lineage-22.2_rk.sh
```

The device configuration is specified by the remote manifest `redroid.xml`. `repo sync` will sync `device_redroid_lineage` to `redroid-lineage-22.2/device/redroid-lineage/`. The local manifest `redroid-22.2-local.xml` only excludes the old kernel backport project.

```bash
./build_lineage_redroid_22.2_arm64.sh
```
