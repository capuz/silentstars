---
repo: "akira2963753/tpu-accelerator-lite"
name: "tpu-accelerator-lite"
description: "Design a Low-cost-AI-Accelerator based on Google's Tensor Processing Unit Version 1 in TSMC 16nm (processing)"
readmeQualityOk: true
url: "https://github.com/akira2963753/tpu-accelerator-lite"
language: "Python"
languages: ["Python"]
languagePcts: [59]
topics: ["ics", "tpu", "ic-design", "low-cost-ai", "ai-accelerator", "asic-design", "asic", "ai-accelerators", "systolic-arrays"]
stars: 23
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2025-07-12T16:36:36Z"
lastCommitAt: "2026-12-27T18:27:39Z"
lastReleaseAt: "2025-11-16T07:19:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 69
undervaluedScore: 42
maintainers: ["akira2963753"]
openGraphImageUrl: "https://opengraph.githubassets.com/b39b29a9109e3b722a4b34700768d867a0427c2d924ed42b0a9c508ff9aff3f1/akira2963753/tpu-accelerator-lite"
---

# TPU-Lite

TPU-Lite is a 32 × 32 weight-stationary systolic array accelerator [1], [5] that computes with reduced-precision operands. Each 8-bit weight is stored as a 5-bit code, so every processing element needs only a 5 × 5 multiplier.

This repository covers the whole flow: RTL, a Python compiler and bit-true model, verification, synthesis, and place and route in a 16 nm FinFET process, up to a final layout with clean timing and DRC at 1 GHz.

| Item | Value |
|:---:|:---:|
| Array | 32 × 32, weight stationary |
| Weight | 8-bit input, stored as a 5-bit code |
| Activation | 4-bit payload, 5-bit operand |
| On-chip memory | 160 KB weight memory, 256 KB unified buffer |
| Peak throughput | 1,024 MAC/cycle, 1.024 TMAC/s at 1 GHz |
| Technology | TSMC ADFP 16 nm FinFET |
| Clock | 1 GHz, slow corner 0.72 V, 125 °C |
| Die | 1.82 mm × 1.82 mm, flip chip |

## Architecture

The left side is the full datapath. The right side shows the inside of the WPU, the RPE, and the accumulator. The array is drawn with 4 × 4 RPEs for readability.
