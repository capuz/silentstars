---
repo: "Helemen7/RedNavi"
name: "RedNavi"
description: "Native macOS driver for AMD RDNA 3 GPUs (Navi 32 RX 7800 XT first): display, Vulkan (RADV) and Metal. Research prototype, contributors welcome."
readmeQualityOk: true
url: "https://github.com/Helemen7/RedNavi"
homepage: "https://discord.gg/7G3bVnKgQM"
language: "C"
languages: ["C", "C++", "Objective-C"]
languagePcts: [38, 28, 27]
topics: ["amd", "gpu-driver", "hackintosh", "kernel-extension", "macos", "metal", "opencore", "rdna3", "vulkan"]
stars: 44
forks: 13
openIssues: 22
closedIssues: 12
watchers: 3
contributors: 8
recentReleases: 0
createdAt: "2026-10-26T17:48:55Z"
lastCommitAt: "2026-12-27T16:41:52Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded"]
healthScore: 84
undervaluedScore: 36
maintainers: ["Helemen7", "insideee", "SzybkiPoPiwo"]
openGraphImageUrl: "https://opengraph.githubassets.com/bc42bb6c68a6eb362e55f918962c05226587072cb40889b6e3558043f13eddb2/Helemen7/RedNavi"
fundingLinks: ["CUSTOM:https://github.com/Helemen7/RedNavi#support--beta-access"]
---

# RedNavi

**A native macOS display driver for AMD RDNA 3 GPUs.**
Radeon RX 7800 XT, RX 7700 XT and RX 7600: native display, Vulkan through RADV, and Metal on top of it.

*Research first, hardware claims backed by evidence.*

> **Warning**
>
> **Experimental.** RedNavi needs OpenCore and SIP turned off, it writes to the GPU from the kernel, and it can hang or crash your machine. Do not install it on a machine you depend on, and have a USB stick with a working OpenCore EFI without the RedNavi kexts. What works and what does not is in the [release notes](https://github.com/Helemen7/RedNavi/blob/HEAD/docs/RELEASE_NOTES.md).
