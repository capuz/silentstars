---
repo: "awemorris/lumiere-gpu"
name: "lumiere-gpu"
description: "RTL Implementation for a Standard GHCI-compliant GPU"
readmeQualityOk: true
url: "https://github.com/awemorris/lumiere-gpu"
language: "Verilog"
languages: ["Verilog"]
languagePcts: [89]
stars: 35
forks: 5
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-10-23T08:22:42Z"
lastCommitAt: "2026-12-27T12:45:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 35
maintainers: ["awemorris"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1430773167/2bf26bd9-0a5e-456f-92a0-811b7f71df87"
---

Lumiere GPU
===========

Gonna illuminate the world!

---

`Lumiere GPU` is an open-source GPU: the Verilog RTL, the Command
Processor firmware, and the driver software for Linux (DRM/KMS + Mesa
Vulkan), Windows (WDDM2) and **zedBSD**. It covers the core paradigms of
Vulkan, DirectX 12 and Metal.

Lumiere also proposes the **GPU Host Controller Interface (GHCI)**, a
register-level interface between a host and a GPU, together with its shader
instruction set, **GSI1**.

### GPU Generations: ATG1, ATG2 and ATG3

The GPU core has three generations. A generation's name and the version in
its directory names are the same thing.

| Generation | Directories | Interface | API level | Status |
| :--- | :--- | :--- | :--- | :--- |
| **ATG1** | `v001` | GHCI 1.0 | Vulkan 1.0 | Frozen (2026-12-22) |
| **ATG2** | `v002` | GHCI 1.0 | Vulkan 1.0 | Complete; closes timing on both FPGA boards |
| **ATG3** | `v003` | GHCI 1.1 | Vulkan 1.3 | In active development |

"API level" is the feature set that the hardware is designed for. No
Khronos conformance is claimed.
