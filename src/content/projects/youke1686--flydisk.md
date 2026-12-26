---
repo: "youke1686/FlyDisk"
name: "FlyDisk"
description: "Open-source hard drive accelerator for Windows"
originalDescription: "Windows 上的开源硬盘加速器 · Open-source hard drive accelerator for Windows"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/youke1686/FlyDisk"
language: "C#"
languages: ["C#"]
languagePcts: [78]
stars: 374
forks: 16
openIssues: 4
closedIssues: 17
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-10-03T09:00:16Z"
lastCommitAt: "2026-12-26T12:00:58Z"
lastReleaseAt: "2026-12-19T15:07:35Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 89
undervaluedScore: 28
maintainers: ["XuanJade", "youke1686"]
openGraphImageUrl: "https://opengraph.githubassets.com/bdac757473fe47dbc9ae0ba738646aecb8deddc7b3f1f168f23612fa2027aa48/youke1686/FlyDisk"
---

# FlyDisk

### Add a two-tier "RAM + SSD" cache to your mechanical hard drive

**No disk swap, no reinstall, drive letters unchanged. The price of a mechanical drive, the experience of an SSD.**

**Simplified Chinese** | [English](https://github.com/youke1686/FlyDisk/blob/HEAD/docs/README_en.md) · [5-Minute Quick Start Tutorial](https://github.com/youke1686/FlyDisk/blob/HEAD/docs/教程_5分钟上手.md) · [How It Works Demo](https://github.com/youke1686/FlyDisk/blob/HEAD/原理演示.html)

> **Warning**
>
> This project is still in **Beta**. It takes over entire hard drives at the block device layer and supports a write-back cache (extreme mode). **Back up important data first, and do not use it directly on your only copy of important files**. For detailed risks and limitations, see [Read before use](#使用前必读).

---

## What you'll see

**Same computer, same mechanical hard drive**, CrystalDiskMark 9.0.3 x64, 128 MiB test file, direct before/after comparison:

| Before acceleration (direct mechanical drive) | After acceleration (FlyDisk) |
| :---: | :---: |
|  |  |
| 4K random read 0.73 MB/s · random write 2.42 MB/s | 4K random read 63.17 MB/s · random write 45.93 MB/s |
