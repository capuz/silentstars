---
repo: "NVIDIA/tensor-ir"
name: "tensor-ir"
description: "TensorIR is a lightweight NVIDIA-owned MLIR compiler frontend for expressing tensor computations and lowering them to NVIDIA CUDA Tile IR."
readmeQualityOk: true
url: "https://github.com/NVIDIA/tensor-ir"
language: "C++"
languages: ["C++", "MLIR"]
languagePcts: [48, 38]
stars: 143
forks: 17
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 27
recentReleases: 5
createdAt: "2026-08-04T15:22:14Z"
lastCommitAt: "2026-12-11T15:09:23Z"
lastReleaseAt: "2026-11-10T20:00:17Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 87
undervaluedScore: 31
maintainers: ["christopherbate", "sfawzy-nv", "sergey-kozub"]
openGraphImageUrl: "https://opengraph.githubassets.com/5ae39195f138f5b39d19c5e5fb23d9a504ea6cae3b2c4a99d7b4240772a7b09b/NVIDIA/tensor-ir"
---

# TensorIR Compiler

## Early Release Status

TensorIR is being released early so the community can evaluate the project,
provide feedback, and engage with the API and development direction.

This release is not yet intended as a performance benchmark or
production-performance commitment. Performance may vary across workloads,
configurations, hardware, and compiler versions as we continue to mature code
generation, heuristics, autotuning, validation, and integration.

We welcome issue reports, feedback on usability and supported workflows, and
contributions that help improve the project.

## Building TensorIR Compiler

### Prerequisites

Required:
- CMake 3.20.0 or later
- C++17 compatible compiler
- CUDA Toolkit 13.3 or later and a compatible NVIDIA driver
- Python 3.10 or later
- Ninja build system

CUDA Toolkit 13.1 can be used for kernels supported by the compatibility
bytecode format by passing `--bytecode-version=compatibility`; the default
compiler and test workflow requires CUDA Toolkit 13.3 or later.

Python bindings (enabled by default):
- Python development headers
- nanobind 2.9 or later
