---
repo: "lzhoang2801/NVDriver"
name: "NVDriver"
description: "A macOS GPU driver stack for modern GSP-RM NVIDIA GPUs"
readmeQualityOk: true
url: "https://github.com/lzhoang2801/NVDriver"
language: "C++"
languages: ["C++", "Objective-C++"]
languagePcts: [67, 23]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-12-12T12:34:49Z"
lastCommitAt: "2026-12-13T18:24:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 75
undervaluedScore: 37
maintainers: ["lzhoang2801", "HighDelay"]
openGraphImageUrl: "https://opengraph.githubassets.com/09246e24518fbe895f84e40d49b424d4a4c9e98a64162320ee5f92a9d72bd42b/lzhoang2801/NVDriver"
---

# NVDriver

A macOS GPU driver stack for modern GSP-RM NVIDIA GPUs, built over unmodified upstream [NVIDIA/open-gpu-kernel-modules](https://github.com/NVIDIA/open-gpu-kernel-modules) and [Mesa](https://gitlab.freedesktop.org/mesa/mesa) (`NIR` / `NAK` / `NIL`).

> **Note**
>
> NVDriver is under active development. Use at your own risk and keep a working recovery path available.

#### Components

| Component | Role |
|---|---|
| `NVRMOpen.kext` | GSP-RM core, PCI/BAR management, and firmware loader over upstream OGKM |
| `NVGeForce.kext` | Darwin accelerator, command queues, and VRAM/GART paging |
| `NVMTLDriver.bundle` | Metal userspace plugin and AIR-to-NAK shader compiler over upstream Mesa |
| `NVVADriver.bundle` | Hardware H.264 decoding through NVDEC, AppleGVA and VideoToolbox |

#### Compatibility

NVDriver is compatible with macOS Ventura 13 up to macOS Tahoe 26.

Supported GSP-RM NVIDIA GPU architectures:

| Architecture | Chip Families |
|---|---|
| Turing | `TU10x` / `TU11x` |
| Ampere | `GA10x` |
| Ada Lovelace | `AD10x` |
| Blackwell | `GB10x` / `GB20x` |
