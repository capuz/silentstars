---
repo: "abrocoma/PS5-CachyOS"
name: "PS5-CachyOS"
description: "Ready-to-flash CachyOS image for jailbroken PS5: SteamOS-style Gaming Mode, 1440p 144 Hz, HDR, FreeSync"
readmeQualityOk: true
url: "https://github.com/abrocoma/PS5-CachyOS"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["cachyos", "gaming", "linux", "playstation-5", "ps5", "ps5-linux", "steam"]
stars: 143
forks: 5
openIssues: 0
closedIssues: 10
watchers: 2
contributors: 3
recentReleases: 7
createdAt: "2026-10-25T19:50:37Z"
lastCommitAt: "2026-12-29T22:54:27Z"
lastReleaseAt: "2026-12-29T08:06:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 98
undervaluedScore: 35
maintainers: ["abrocoma", "MastaG"]
openGraphImageUrl: "https://opengraph.githubassets.com/d84cb2d952cf299791a94c2a7ae29db87a8deff2b6606008f19bdc769a91684a/abrocoma/PS5-CachyOS"
---

# CachyOS on PS5

**Steam Deck mode and a Linux desktop on your jailbroken PS5.**

## What you need

- A **jailbroken PS5**, firmware 3.00-13.60
- A **drive**: USB, or NVMe ([M.2 setup](#boot-from-the-m2-with-no-usb-m2linux)). It will be erased

| File | What it's for |
|---|---|
| [**CachyOS image**](https://github.com/abrocoma/PS5-CachyOS/releases/latest) | The system |
| [**usbloader.elf**](https://github.com/abrocoma/PS5-Linux-Flasher/releases/latest/download/usbloader.elf) | The Linux loader: starts Linux |

## How it works

1. An **exploit** lets the PS5 run your own payloads.
2. The **Linux loader** reads the kernel from the drive into memory and puts the PS5 into rest mode.
3. When you press the power button, the PS5 **wakes up in Linux** instead of PS5 OS.
4. **Restarting takes you back to PS5 OS.** To get into Linux again, run the exploit and the loader again.

From USB, Linux runs entirely from the drive and installs nothing on the PS5's internal storage.
