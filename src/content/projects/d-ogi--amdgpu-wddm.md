---
repo: "D-Ogi/amdgpu-wddm"
name: "amdgpu-wddm"
description: "Open Windows (WDDM) driver stack for AMD GPUs, developed first on the ASRock BC-250 (gfx1013). Not affiliated with AMD, ASRock or Microsoft."
readmeQualityOk: true
url: "https://github.com/D-Ogi/amdgpu-wddm"
language: "C"
languages: ["C"]
languagePcts: [75]
topics: ["amd", "bc-250", "cyan-skillfish", "gpu-driver", "mesa", "radv", "vulkan", "wddm", "windows-driver"]
stars: 120
forks: 10
openIssues: 13
closedIssues: 22
watchers: 9
contributors: 2
recentReleases: 10
createdAt: "2026-09-26T18:19:10Z"
lastCommitAt: "2026-12-10T18:42:15Z"
lastReleaseAt: "2026-10-13T08:47:21Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 89
undervaluedScore: 32
maintainers: ["D-Ogi"]
openGraphImageUrl: "https://opengraph.githubassets.com/3694659fff3f2bcee10439d83eedc7aacb03f68f35550a4ef2ee6a7bb88f4429/D-Ogi/amdgpu-wddm"
discussionCount: 1
---

Nagi is an open Windows driver for AMD GPUs. It is built first and hardware-verified on the ASRock BC-250 (AMD Cyan
Skillfish APU, gfx1013), with a multi-GPU architecture expanding to PlayStation 5 (AMD Oberon) and newer AMD GPUs. The
Windows desktop, Direct3D 12, Direct3D 11 and Vulkan games run on the GPU of the board. Inside, the kernel driver uses
AMD's own amdgpu code, and Mesa RADV, DXVK and vkd3d-proton work behind the standard Windows runtimes. The driver is
experimental and has a test signature. Not affiliated with or endorsed by AMD, ASRock, Sony or Microsoft.

## Install

You need an ASRock BC-250 with Windows 11 x64, version 23H2 or newer, and an internet connection.

1. Download the setup program from the [latest release](https://github.com/D-Ogi/amdgpu-wddm/releases/latest).
2. Run it and click Install. It checks the board, downloads the AMD GPU firmware, turns on the test mode of
   Windows and restarts the computer.
3. After the restart, Nagi Control App shows the driver, the clocks, the temperature and the fan.
