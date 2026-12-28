---
repo: "signal-slot/yakogl"
name: "yakogl"
description: "OpenGL ES 2.0 and EGL 1.5 for embedded GPUs, without an OS GPU driver: Zephyr or bare metal, in Rust"
readmeQualityOk: true
url: "https://github.com/signal-slot/yakogl"
homepage: "https://yako.gl"
language: "Rust"
languages: ["Rust"]
languagePcts: [78]
topics: ["bare-metal", "egl", "embedded", "gpu", "no-std", "opengl-es", "rust", "zephyr"]
stars: 7
forks: 2
openIssues: 318
closedIssues: 21539
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-10-27T02:18:15Z"
lastCommitAt: "2026-12-28T13:32:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 61
maintainers: ["tasuku-suzuki-signalslot", "xxxxxxxxxxxxx"]
openGraphImageUrl: "https://opengraph.githubassets.com/88cf203176c85699a957af1e0e4c6fde8fc8f7bd80e24ab48b9b3ba729fa5518/signal-slot/yakogl"
---

# YakoGL

YakoGL is an OpenGL ES 2.0 + EGL library for embedded GPUs that runs without an
operating-system GPU driver. It drives the GPU directly, from Zephyr or bare metal.
Applications are ordinary GL ES 2.0 clients built against the Khronos headers in
`include/`.

The library is a `no_std` Rust crate (`yakogl`) with a C ABI (`capi/`). The GPU drivers
it needs are in `driver/`, in the same repository.

The name comes from 夜光貝 (yakogai), the turban shell whose nacre is cut for 螺鈿
(raden) inlay. It also reads as "yet another kernel-optional GL".

## Boards

One GPU per build, chosen by exactly one Cargo feature (none or two is a compile error):

| Board | SoC | GPU | Cargo feature |
| --- | --- | --- | --- |
| Toradex Verdin AM62P | TI AM62P | Imagination PowerVR BXS-4-64 | `gpu-powervr` |
| Toradex Verdin iMX8M Plus | NXP i.MX 8M Plus | Vivante GC7000UL | `gpu-vivante` |
| Raspberry Pi 4 | Broadcom BCM2711 | Broadcom V3D 4.2 | `gpu-v3d` |
| Atmark Techno Armadillo-X2 | NXP i.MX 8M Plus | Vivante GC7000UL | `gpu-vivante` |
