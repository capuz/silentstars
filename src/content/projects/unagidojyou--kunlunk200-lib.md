---
repo: "UnagiDojyou/kunlunK200_lib"
name: "kunlunK200_lib"
description: "Investigation into the Kunlun K200 AI Accelerator"
readmeQualityOk: true
url: "https://github.com/UnagiDojyou/kunlunK200_lib"
language: "C++"
languages: ["C++"]
languagePcts: [87]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-17T11:27:25Z"
lastCommitAt: "2026-12-29T15:44:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 47
maintainers: ["UnagiDojyou", "sam6321"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d70bc5649d2416aed0f5f4227f704eb70c8426319d653a9dbc1297d1f829cac/UnagiDojyou/kunlunK200_lib"
---

# KunlunK200: KL1 device library (0.8.0)

Repository: [UnagiDojyou/kunlunK200_lib](https://github.com/UnagiDojyou/kunlunK200_lib).

An independent C++ userspace device library for Baidu Kunlun K200 (KL1). It can be built and used without GGML, `llama.cpp`, or model files.

## Responsibilities

- `include/kunlun/`, `src/`: device allocation, H2D/D2H/D2D/P2P transfers, F32/F16/Q4_0/Q6_K/rowwise-INT8 matrix multiplication, V7/W8/PP4 weight layouts, resident Attention / FlashAttention, KV-max cache, and elementwise / RMS / SwiGLU / GET_ROWS / SET_ROWS kernels.
- `kernels/`: native XPU device sources compiled outside the source tree into `<libdir>/kunlunk200/kernels/*.{bin,entry}`.
- `tests/`: standalone correctness validation programs (controlled by `KUNLUN_BUILD_TESTS`, default `ON` for top-level builds).
- `bench/`: performance benchmarks (controlled by `KUNLUN_BUILD_BENCHMARKS`, default `ON`).
- `tools/thermal-guard.py` (installed as `k200-thermal-guard`): bounded execution with die/HBM temperature monitoring and a persistent 80 °C stop latch (`THERMAL_ABORT`).
