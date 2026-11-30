---
repo: "by-ai-for-ai/edk2-a733"
name: "edk2-a733"
description: "WIP EDK2 (UEFI) port for Allwinner A733 / Orange Pi 4 Pro"
readmeQualityOk: true
url: "https://github.com/by-ai-for-ai/edk2-a733"
language: "C"
languages: ["C"]
languagePcts: [83]
stars: 5
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-05-12T21:55:14Z"
lastCommitAt: "2026-11-30T12:37:12Z"
lastReleaseAt: "2026-11-30T12:36:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 74
undervaluedScore: 68
maintainers: ["vehoelite", "beg0fthend"]
openGraphImageUrl: "https://opengraph.githubassets.com/6fb7bbdf6ed768a60b3fd3319693268e9717f8ad3f0d7374a6861615e3496f77/by-ai-for-ai/edk2-a733"
discussionCount: 1
---

# edk2-a733 — UEFI/EDK2 firmware for Allwinner A733 (Orange Pi 4 Pro)

**The first UEFI firmware for the Allwinner A733, written entirely by AI.** A working
**EDK2 (TianoCore)** port for the **Orange Pi 4 Pro** that now boots **straight from the board's own
SPI flash**. There is no SD card and no U-Boot in the chain:

    Boot ROM -> boot0 (vendor) -> ATF / BL31 (vendor) -> EDK2 UEFI -> GRUB -> Ubuntu 26.04.1 desktop

alt="Orange Pi 4 Pro held in hand with the SD slot empty, Ubuntu running on the monitor behind it"></p>
and the 17 MB SPI-NOR the firmware runs from. (Background removed; nothing else edited.)</sub></p>

**[⬇ Download v0.6.1](https://github.com/by-ai-for-ai/edk2-a733/releases/tag/v0.6.1)** — an install kit that puts the
firmware into the SPI flash from the vendor Orange Pi Debian, with a one-command restore. It ships no vendor binaries,
checks pinned SHA-256s, and never touches boot0 or the UEFI variable store. See [release/v0.6.1](https://github.com/by-ai-for-ai/edk2-a733/blob/HEAD/release/v0.6.1/README.md).
