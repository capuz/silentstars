---
repo: "tuna/tapa"
name: "tapa"
description: "TAPA compiles task-parallel HLS program into high-performance FPGA accelerators."
readmeQualityOk: true
url: "https://github.com/tuna/tapa"
homepage: "https://tapa.rtfd.io"
language: "C++"
languages: ["C++", "Rust"]
languagePcts: [60, 34]
stars: 27
forks: 6
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 25
recentReleases: 4
createdAt: "2025-11-12T22:54:21Z"
lastCommitAt: "2026-12-15T22:33:25Z"
lastReleaseAt: "2026-12-13T05:46:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 73
maintainers: ["hnkor"]
openGraphImageUrl: "https://opengraph.githubassets.com/9ac1eeb27a9176db2bc3eac9b3f637732bb2bc1eba1f6404059b0672371a9a60/tuna/tapa"
---

# TAPA

TAPA is a task-parallel HLS framework that compiles C++ dataflow programs to
Verilog RTL for Xilinx FPGAs. Software simulation runs on a Linux machine
without FPGA hardware or Xilinx tools.

*C++ source → `tapa compile` → RTL (.xo) → Vitis v++ → FPGA bitstream*

Published results: 2× higher frequency on average versus Vivado
[[1]](https://doi.org/10.1145/3431920.3439289), with 7× faster compilation and
3× faster software simulation versus Vitis HLS
[[2]](https://doi.org/10.1109/fccm51124.2021.00032).
