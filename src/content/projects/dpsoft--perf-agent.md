---
repo: "dpsoft/perf-agent"
name: "perf-agent"
description: "eBPF-based Linux profiler — CPU, GPU and off-CPU in one flame graph, with CUDA kernels correlated to the launching stack. System-wide or per-PID, pprof output."
readmeQualityOk: true
url: "https://github.com/dpsoft/perf-agent"
language: "Go"
languages: ["Go", "C"]
languagePcts: [58, 36]
topics: ["bpf", "dwarf", "ebpf", "go", "linux", "observability", "performance", "pgo", "pprof", "profiling"]
stars: 6
forks: 1
openIssues: 4
closedIssues: 76
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2025-01-07T22:23:25Z"
lastCommitAt: "2026-12-29T21:54:05Z"
lastReleaseAt: "2026-10-15T19:01:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 81
maintainers: ["dpsoft"]
openGraphImageUrl: "https://opengraph.githubassets.com/11dd98fce74d90bc7327a0b54a4314df8c0ee7304114cce0795b0085a97f3a16/dpsoft/perf-agent"
---

*eBPF-based Linux profiler — CPU, GPU and off-CPU in one flame graph, with CUDA kernels correlated to the launching stack. System-wide or per-PID, pprof output.*

---

*One capture of a live PyTorch training loop on an RTX 3090: a 15-second CPU and
GPU profile fused into one graph, with NVML telemetry sampled across the whole
30-second capture, attach and setup included. Every launch carried its CPU stack
(`PERFAGENT_GPU_SAMPLE_PERIOD=1`), so the GPU half is call paths, not unsampled
time. It follows `pa_train_step (torch_workload.py:76)` under `Thread.run
(threading.py:1001)`, down through `torch::autograd` and `cublasSgemm_v2`,
across the `[gpu:launch]` boundary into a `cutlass_80_simt_sgemm` kernel, beside
torch's autograd engine thread launching `ampere_sgemm_128x64_tn` — then
highlights every `cublas` frame.
[Interactive version](https://htmlpreview.github.io/?https://github.com/dpsoft/perf-agent/blob/main/docs/flamegraph-pytorch-gpu.html)
· [Still image](https://github.com/dpsoft/perf-agent/blob/HEAD/docs/flamegraph-pytorch-gpu.png).*

---
