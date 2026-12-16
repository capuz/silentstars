---
repo: "Baekpica/ds4-dfm-rs"
name: "ds4-dfm-rs"
description: "Rust-host continuation of DwarfStar for explicit, hardware-validated large-model inference on DGX-Spark."
readmeQualityOk: true
url: "https://github.com/Baekpica/ds4-dfm-rs"
language: "C"
languages: ["C", "Cuda", "Rust"]
languagePcts: [30, 26, 24]
stars: 26
forks: 9
openIssues: 0
closedIssues: 5
watchers: 0
contributors: 18
recentReleases: 3
createdAt: "2026-08-26T07:24:24Z"
lastCommitAt: "2026-12-16T01:02:22Z"
lastReleaseAt: "2026-11-01T05:08:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 53
maintainers: ["Baekpica", "JLFN"]
openGraphImageUrl: "https://opengraph.githubassets.com/98443e8b2536a5e220f5bdf36a5faa11bd7b288d1d7a96c11035e5a2d92b8ba8/Baekpica/ds4-dfm-rs"
fundingLinks: ["GITHUB:https://github.com/Baekpica", "BUY_ME_A_COFFEE:https://buymeacoffee.com/baekpica"]
---

# DwarfStar / ds4-dfm-rs

**DwarfStar** (`ds4`) runs a deliberately limited set of large open-weight
models on local machines. Model loading, chat templates, tool calls, KV reuse
and the HTTP server are built and tested together.

`ds4-dfm-rs` is the independent Rust-host continuation of
[`Baekpica/ds4`](https://github.com/Baekpica/ds4). Rust owns the host and serving
policy; the optimized C/CUDA/Metal backend remains native. The release reference
is the 128 GB NVIDIA DGX Spark / GB10. Support is specific to the
[listed model artifacts](#supported-model-families) and their recorded gates.

[Quick start](#quick-start) · [Models](#supported-model-families) ·
[API](#http-compatibility) · [Documentation](https://github.com/Baekpica/ds4-dfm-rs/blob/HEAD/docs/README.md)
