---
repo: "xiananliu/g83-11gen-hackintosh-tahoe-efi"
name: "g83-11gen-hackintosh-tahoe-efi"
description: "Toshiba dynabook G83/HS (Tiger Lake i5-1135G7) Hackintosh EFI for macOS Tahoe&Sequioa / OpenCore 1.0.8"
originalDescription: "Toshiba dynabook G83/HS (Tiger Lake i5-1135G7) Hackintosh EFI for macOS Tahoe&Sequioa / OpenCore 1.0.8"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/xiananliu/g83-11gen-hackintosh-tahoe-efi"
language: "ASL"
languages: ["ASL"]
languagePcts: [81]
stars: 132
forks: 17
openIssues: 8
closedIssues: 10
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-07T18:18:01Z"
lastCommitAt: "2026-12-24T12:35:13Z"
lastReleaseAt: "2026-11-20T15:09:13Z"
status: "newborn"
tags: ["release_machine"]
healthScore: 90
undervaluedScore: 32
maintainers: ["xiananliu", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/5832f79e0e74a95a437d1da35c3ff85b872f7238a72bdc1af74c2ffbef4473ac/xiananliu/g83-11gen-hackintosh-tahoe-efi"
---

# g83-11gen-hackintosh-tahoe-efi

> **This machine's Hackintosh solution was mentioned by Bilibili UP host 老张是大佬 (see the image below; the group member 五菱宏光s in the subtitles is me). Keeping it here as a memento: the complete result of a scrappy DIY project.
>
> 

Toshiba dynabook G83/HS (11th gen Tiger Lake) Hackintosh EFI, supporting macOS Sequoia (15.8.x) and macOS Tahoe (26.7+). Based on OpenCore 1.0.8 RELEASE.

**1.5.5 update**. Upgrades Dynabook WhateverXe to 0.9.0, enables S0ix deep sleep on this machine's SATA system disk, and updates the Wi-Fi and Bluetooth drivers. The sleep tests in this release used a SATA SSD; NVMe sleep has not been verified. See the [1.5.5 release notes](https://github.com/xiananliu/g83-11gen-hackintosh-tahoe-efi/blob/HEAD/docs/releases/1.5.5.md).

## 1. Minimum system requirements

This EFI supports both OS versions (ForbiddenItlwm, BTLEAdvFixup and SimpleHDA are loaded according to the kernel version):

| System | Version |
|------|------|
| macOS Sequoia | 15.8.x |
| macOS Tahoe | 26.7 or later |
