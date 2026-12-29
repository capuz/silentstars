---
repo: "flopsy2iqq/ac-dlssg"
name: "ac-dlssg"
description: "NVIDIA DLSS Frame Generation (2X, 3X, 4X) mod for Assetto Corsa with Custom Shaders Patch, on RTX 20, 30, 40 and 50. Free and open source."
readmeQualityOk: true
url: "https://github.com/flopsy2iqq/ac-dlssg"
homepage: "https://ac-dlssg.flopsy2iq.love/"
language: "C++"
languages: ["C++", "PowerShell"]
languagePcts: [68, 26]
topics: ["assetto-corsa", "assetto-corsa-mod", "csp", "custom-shaders-patch", "dlss", "dlss-frame-generation", "dlss-g", "frame-generation", "multi-frame-generation", "nvidia"]
stars: 25
forks: 3
openIssues: 2
closedIssues: 10
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-09-28T03:31:11Z"
lastCommitAt: "2026-12-29T08:07:05Z"
lastReleaseAt: "2026-12-26T20:55:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 84
undervaluedScore: 51
maintainers: ["flopsy2iqq"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1391711152/fd73ff95-e0f8-4cdc-9c39-bdef441ac3a9"
fundingLinks: ["KO_FI:https://ko-fi.com/flopsy2iq", "PATREON:https://patreon.com/flopsy2iq"]
---

NVIDIA DLSS Frame Generation (DLSS-G 2X, 3X and 4X) for **Assetto Corsa** with **Custom Shaders Patch**.

**Version 1.3.1. Frame generation works in game.** On the test PC the frame rate doubles with no ghosting and no blur. The pictures are in [Screenshots](#screenshots).

Assetto Corsa renders with DirectX 11. DLSS Frame Generation runs only on DirectX 12 and Vulkan, through NVIDIA Streamline. ac-dlssg connects the two:

- The game keeps rendering in DirectX 11.
- Each finished frame is presented through a DirectX 12 swap chain created with Streamline, and DLSS-G inserts a generated frame between every two real ones.
- Depth and motion vectors come from the DLSS upscaling pass that CSP already runs.
- The camera comes from a small CSP Lua app that the installer adds.
