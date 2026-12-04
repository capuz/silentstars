---
repo: "OpenBootProject/OpenBoot"
name: "OpenBoot"
description: "Open boot stack for Apple Silicon: EL2 bootloader, UEFI and Windows 11 ARM64 drivers"
readmeQualityOk: true
url: "https://github.com/OpenBootProject/OpenBoot"
homepage: "https://openbootproject.github.io/OpenBoot/"
language: "C"
languages: ["C"]
languagePcts: [76]
topics: ["apple-silicon", "arm64", "bootloader", "uefi", "windows-on-arm"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-03T20:07:56Z"
lastCommitAt: "2026-12-04T19:57:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 49
maintainers: ["KotLikeCat"]
openGraphImageUrl: "https://opengraph.githubassets.com/8a880d10e35854995ee0eb827698fa85f8abde1e749a860c7ebf8074f31e1741/OpenBootProject/OpenBoot"
discussionCount: 0
---

**An open boot stack for Apple Silicon: bootloader, UEFI and Windows 11 ARM64 drivers.**

OpenBoot is an independent ARM64 bootloader and hardware-interoperability
project for Apple Silicon. A small supervisor at EL2 owns the hardware, a
standard UEFI environment runs on top of it, and drivers written for the
purpose let Windows 11 ARM64 run natively. It is built from observed hardware
behaviour, not from vendor sources. The current target is the MacBook Pro M5 Pro
(Mac17,8 / J716s / T6050).

## Status

This is bring-up code for one machine, and it moves quickly. Documentation pages are drafts until marked otherwise.

| State | What |
|---|---|
| Works today (M5 Pro only) | The OpenBoot boot object and its UI; the OBLink debug link; native Windows 11 ARM64 from the internal disk with the project's drivers in development builds |
| Experimental | GPU driver (Direct3D 11 only), Wi-Fi and Bluetooth, USB-C and Thunderbolt, installer, driver signing chain |
| Not yet | Other Macs (an unknown machine is reported as such; an analysis mode inspects it but boots nothing), Direct3D 12, a finished installer |
