---
repo: "skmp/nullgc"
name: "nullgc"
description: "An experimental Nintendo GameCube emulator, a configuration driven ahead of time static recompiler"
readmeQualityOk: true
url: "https://github.com/skmp/nullgc"
language: "C++"
languages: ["C++"]
languagePcts: [60]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 4
createdAt: "2026-12-13T05:26:19Z"
lastCommitAt: "2026-12-29T22:50:59Z"
lastReleaseAt: "2026-12-29T09:56:52Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 54
maintainers: ["skmp", "skmp-bot"]
openGraphImageUrl: "https://opengraph.githubassets.com/8aa37fe6bdceb96dc5da6d242ef1717c6264d80761daaa78503d61a9b7b64298/skmp/nullgc"
---

# nullGC

## Status (2026)

Development has restarted. The goal is a portable GameCube emulator whose primary target is MiSTer, where the ARM side runs the CPU and an FPGA renderer draws.

| Platform | Role | Rendering |
|---|---|---|
| MiSTer (DE10-Nano, 2× Cortex-A9) | Primary target | FPGA (clipper-rtl-lite, a Flipper implementation) |
| Linux x86-64 | Development | WebGPU (wgpu-native) |
| wasm | Planned | WebGPU (emdawnwebgpu) |
| PS3 (PSL1GHT) | Planned | RSX |

Core design:
- **Guest memory** is byte-reversed (negative addressing), so big-endian accesses need no byte swaps. One base register at `ram_top - 4` addresses RAM as `[base - addr]` and the emulator context as `[base + offset]`. RAM sits in a 512 MB fastmem window.
- **GX FIFO**: the write-gather pipe stores into a FIFO in guest RAM. A second thread consumes it, does T&L and submits screen-space primitives to the backend.
- **Gekko CPU**: an interpreter first. Paired singles are stored as two doubles. The dynarec comes later, with an IL that also supports a wasm backend and AOT use.
- **Dynarec status**: P2 of `docs/dynarec/DESIGN.md` (sec. 23.5) on x86-64 and P4 (sec.
