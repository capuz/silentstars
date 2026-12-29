---
repo: "bubblebabyboi/slopcore"
name: "slopcore"
description: "Slopcore: an in-house RV64GCV RISC-V core and SoC that boots Debian on an AWS F2 FPGA at 100 MHz"
readmeQualityOk: true
url: "https://github.com/bubblebabyboi/slopcore"
language: "C++"
languages: ["C++", "SystemVerilog"]
languagePcts: [34, 32]
stars: 29
forks: 3
openIssues: 78
closedIssues: 137
watchers: 0
contributors: 3
recentReleases: 7
createdAt: "2026-10-12T22:36:33Z"
lastCommitAt: "2026-12-29T00:12:12Z"
lastReleaseAt: "2026-12-28T09:18:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 44
maintainers: ["bubblebabyboi"]
openGraphImageUrl: "https://opengraph.githubassets.com/d163c6f725dfb1c02d7bdcf168e8ac9a003de7ddf9244a2d27a170892bbda89a/bubblebabyboi/slopcore"
---

# Slopcore

Slopcore is an open, from-scratch RISC-V system-on-chip. It is built
around an in-house 64-bit application core and boots Debian on a real
FPGA in the cloud. This page holds the current results; each one comes
from a test in this repository or from a dated log in
[`docs/evidence/`](https://github.com/bubblebabyboi/slopcore/blob/HEAD/docs/evidence/README.md).

## Results

As of 2026-12-28.

| What | Result | Source |
|---|---|---|
| **CoreMark** | **5.58 per MHz** in simulation, compiled with GCC 16.2 | [`PERFORMANCE.md`](https://github.com/bubblebabyboi/slopcore/blob/HEAD/docs/PERFORMANCE.md#coremark-over-time) |
| **riscv-tests** | 123 of 123, with the normal and with the F2 settings | [`COMPLIANCE.md`](https://github.com/bubblebabyboi/slopcore/blob/HEAD/docs/COMPLIANCE.md) |
