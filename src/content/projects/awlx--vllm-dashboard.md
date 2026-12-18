---
repo: "awlx/vllm-dashboard"
name: "vllm-dashboard"
description: "Live dashboard for vLLM and TensorFold servers, with NVIDIA and AMD GPU and host metrics. One Go binary for one node or a fleet."
readmeQualityOk: true
url: "https://github.com/awlx/vllm-dashboard"
language: "Go"
languages: ["Go", "HTML"]
languagePcts: [77, 21]
topics: ["dashboard", "golang", "gpu", "monitoring", "prometheus", "vllm", "amd", "grafana", "llm", "nvidia"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 4
recentReleases: 4
createdAt: "2026-08-30T06:16:16Z"
lastCommitAt: "2026-12-18T15:09:53Z"
lastReleaseAt: "2026-12-02T12:38:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 68
maintainers: ["awlx", "misery", "tonyzzz321"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fdf0a386e5ee30c477566f98db0258ec0a6c17b42f29c8e12aed117b6f411a1/awlx/vllm-dashboard"
---

# vLLM Fleet Dashboard

vLLM Fleet Dashboard shows live metrics of [vLLM](https://github.com/vllm-project/vllm)
and TensorFold servers. It also shows GPU, CPU, memory, and network data of
the host. One Go binary monitors one node or a fleet of nodes.

## Features

- Live charts for throughput, latency, requests, KV cache, prefix cache, and
  speculative decoding.
- A per-GPU table with VRAM attributed to each model (color-coded
  segments), memory busy, utilization, temperature, power against its limit,
  and clock, from `nvidia-smi` or `amd-smi`. A GPU that throttles carries a
  badge; clicking a row expands the GPU type, the fan speed, the PCIe link,
  the memory clock, the active throttle reasons, and the processes on the
  GPU with their VRAM and, when opted in via `VLLM_DASHBOARD_GPU_PROC_UTIL`,
  their engine utilization. In
  the single-model view the table shows only the GPUs that model uses.
  On GB10, Shared RAM shows host memory use, including CPU and GPU allocations.
  The ≈ symbol marks an estimate. It adds anonymous resident RAM of model
  processes to driver memory, up to the available share of used RAM. These
  counters can overlap.
