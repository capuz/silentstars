---
repo: "PcificLtd/perence"
name: "perence"
description: "Bare-metal LLM inference in Rust and CUDA for NVIDIA Blackwell and next-generation hardware. Built from scratch to push time to first token, prefill throughput, decode latency, high-concurrency stability, and memory efficiency to the silicon ceiling."
readmeQualityOk: true
url: "https://github.com/PcificLtd/perence"
homepage: "https://business.pcific.ai/perence"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["ai-infrastructure", "continuous-batching", "cuda", "dgx-spark", "fp4", "gpu-computing", "kv-cache", "llm-inference", "moe", "nvfp4"]
stars: 64
forks: 4
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-12-06T09:07:44Z"
lastCommitAt: "2026-12-21T19:47:28Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 38
maintainers: ["selzer25"]
openGraphImageUrl: "https://opengraph.githubassets.com/34445e60bcb2536b274c257e5ccb9e97af65476d3c0bd8c3ced3990cab988b12/PcificLtd/perence"
discussionCount: 0
---

---

## Why Perence

Most inference stacks wrap GPU math inside a Python runtime, trading milliseconds of CPU scheduling overhead, memory fragmentation, and coarse kernel launches for convenience. When short interactive chats share a GPU with long document prefills, that overhead turns into stalled streams, tail-latency spikes, and wasted VRAM.

Perence is an open-source, MIT-licensed native inference engine built from scratch in Rust and CUDA (`libcuda` + `cuBLASLt`) with zero Python on the serving hot path. It originated as **Pcific Inference** inside Pcific Marketplaces Ltd and was spun out and open-sourced to squeeze real throughput, predictable latency, L2 persistence, Green Context SM isolation, RoCE v2 RDMA, and NVMe `O_DIRECT` I/O out of NVIDIA Blackwell hardware.

> **Project maturity:** Perence is fast-moving bare-metal software under active development. Expect rough edges as kernels, hardware profiles, and model coverage evolve. Reproducible bug reports and benchmark regressions are welcome in GitHub Issues (credited in the fix PR), and feature/model requests live in [GitHub Discussions](https://github.com/PcificLtd/perence/discussions).
