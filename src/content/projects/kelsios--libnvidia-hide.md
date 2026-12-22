---
repo: "Kelsios/libnvidia-hide"
name: "libnvidia-hide"
description: "LD_PRELOAD workaround for Electron dGPU wakeups"
readmeQualityOk: true
url: "https://github.com/Kelsios/libnvidia-hide"
language: "C"
languages: ["C"]
languagePcts: [98]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2025-12-13T17:49:22Z"
lastCommitAt: "2026-12-22T20:11:48Z"
status: "thriving"
tags: []
healthScore: 90
undervaluedScore: 40
maintainers: ["Kelsios", "henry701"]
openGraphImageUrl: "https://opengraph.githubassets.com/6a23122466245b8ba87019cdb81a239c2a5887ebf703f4e9e86fce4de54bcfe2/Kelsios/libnvidia-hide"
---

# libnvidia-hide
**Prevent Electron apps from waking NVIDIA dGPU on hybrid laptops (LD_PRELOAD)**

---

## What this is

`libnvidia-hide` is a **userspace NVIDIA-hiding solution** for hybrid GPU laptops.

It consists of:

- a **shared library** (`libnvidia-hide.so`) that hides NVIDIA devices from a process using `LD_PRELOAD`
- a **launcher binary** (`nvidia-hide`) that applies the library *per application*, without requiring a global preload

The goal is to prevent Electron / Chromium-based applications (VS Code, Discord, Slack, etc.) from **waking the NVIDIA dGPU unnecessarily**, while keeping:

- full filesystem access
- portals, camera, microphone, clipboard
- normal desktop integration

No sandboxing, cgroups, udev rules, kernel patches, or driver removal are involved.

---

## The problem

On modern hybrid GPU laptops, Electron applications frequently:

- enumerate **all DRM devices** (`/dev/dri/card*`, `renderD*`)
- load **NVIDIA GBM / GLX / Vulkan libraries**
- parse **NVIDIA Vulkan ICDs and implicit layers**
- probe **PCI configuration space** for GPUs
- open `/dev/nvidia*` character devices

Any of the above is enough to **runtime-resume the NVIDIA GPU**, causing:
