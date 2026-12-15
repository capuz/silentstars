---
repo: "LibreCalc-org/OS"
name: "OS"
description: "LibreCalc, a free and open-source independent OS for the NumWorks N0120 calculator"
readmeQualityOk: true
url: "https://github.com/LibreCalc-org/OS"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
stars: 19
forks: 2
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-09-08T07:58:34Z"
lastCommitAt: "2026-12-15T09:52:54Z"
lastReleaseAt: "2026-12-15T09:57:22Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 46
maintainers: ["Bjarnos", "InformatiquePro", "andr3i1010"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0f7896a4cd6b5a6df3d7b04ba4ef2d1128b02c2910e04f2ca545110511c6929/LibreCalc-org/OS"
---

# LibreCalc

LibreCalc is an experimental, independent operating system project for the
NumWorks N0120 calculator.

## Installation
You need an exploit like [Wirehax](https://github.com/LibreCalc-org/Wirehax), [Slothax](https://slothax.andrei1010.dev) or [Librehax](https://librehax.andrei1010.dev/) to unlock the stock bootloader and overwrite it with LibreCalc.

If you want to install LibreCalc using SWD, check https://blog.ayabusa.dev/2025/11/07/lets-create-an-os-for-the-numworks-a-different-approach-part-2/

## Workspace
- `bootloader/` is the bootloader that lives in the internal flash. Its goal is to boot the kernel from external flash, and to provide a DFU interface for flashing.
- `kernel/` is the kernel that lives in the external flash. It is responsible for providing safe access to the hardware for the userspace.
- `hardware/` is the shared hardware library.

## Requirements

- Rustup
- GNU Make
- Python 3
- GNU ARM Embedded Toolchain (arm-none-eabi)

## Build

```sh
make all
```

This creates:
