---
repo: "v3kt0r-87/Mesa-Turnip-Builder"
name: "Mesa-Turnip-Builder"
description: "Script to build Freedreno Turnip Vulkan Driver as a Module for Magisk or EMULATORS"
readmeQualityOk: true
url: "https://github.com/v3kt0r-87/Mesa-Turnip-Builder"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["adreno-gpu-drivers", "aosp-android", "kernelsu-module", "magisk-module", "mesa3d-drivers", "snapdragon", "oss"]
stars: 226
forks: 22
openIssues: 0
closedIssues: 12
watchers: 4
contributors: 2
recentReleases: 0
createdAt: "2024-04-18T10:22:06Z"
lastCommitAt: "2026-12-01T21:50:38Z"
lastReleaseAt: "2024-12-06T05:33:59Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 28
maintainers: ["v3kt0r-87"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa4c05445e1f5350ff923e6383593b93fef2dc18fc904625ee73a4ba33006f3b/v3kt0r-87/Mesa-Turnip-Builder"
discussionCount: 0
---

# Freedreno Turnip Builder

### Stable Mesa + Android NDK (r30)

Simple Bash script to build Turnip Vulkan drivers for Magisk,KernelSU and Android Emulators.

## Branches

Both `stable` (Android NDK) and `test-gcc` (GCC 16 + LLD) are verified stable. `test-gcc` reduces the toolchain download by ~491 MiB (~214 MiB vs. ~704 MiB for NDK r30) and is planned to become the default branch.

| Branch | Toolchain | Output Archives | Status |
|---|---|---|---|
| `stable` | Android NDK (r30 / Clang + LLD) | `Turnip-<ver>-MAGISK-KSU.zip`<br>`Turnip-<ver>-EMULATOR.zip` | Stable (current default) |
| `test-gcc` | [AmanoTeam/android-gcc-cross](https://github.com/AmanoTeam/android-gcc-cross) (GCC 16 + LLD) | `Turnip-<ver>-gcc-MAGISK-KSU.zip`<br>`Turnip-<ver>-gcc-EMULATOR.zip` | Stable (soon to be default) |

## What's New

See the latest changes in [UPDATES.md](https://github.com/v3kt0r-87/Mesa-Turnip-Builder/blob/HEAD/UPDATES.md) or grab prebuilts from [Releases](https://github.com/v3kt0r-87/Mesa-Turnip-Builder/blob/HEAD/../../releases).

## How to Build Locally

Clone the repository and run the build script:

```bash
bash build-turnip.sh
```
