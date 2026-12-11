---
repo: "itdevwu/xprobe"
name: "xprobe"
description: "Live Linux CPU, Python, and CUDA profiler built for AI agents — minimizing friction on the path to RSI."
readmeQualityOk: true
url: "https://github.com/itdevwu/xprobe"
language: "Rust"
languages: ["Rust"]
languagePcts: [65]
topics: ["agent-skills", "ai-agents", "claude-code", "codex", "cuda", "cupti", "cursor", "ebpf", "gpu", "latency"]
stars: 35
forks: 0
openIssues: 7
closedIssues: 36
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-20T05:10:59Z"
lastCommitAt: "2026-12-11T19:56:12Z"
lastReleaseAt: "2026-08-08T16:03:44Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 37
maintainers: ["itdevwu"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1306237409/568e544f-5591-4a62-bc9f-3314c2591dd2"
---

## ⚡ Why xprobe?

Traditional profilers are built for human eyes and GUIs: bulky traces, slow exports, heavy overhead, and noise that burns an agent's context window. Recursive self-improvement (RSI) needs the opposite — a live, low-friction sensor that emits compact, script-ready data on one shared timeline and turns profiling into a fast, honest feedback loop.

| Capability | `xprobe` | `perf` / `uprobe` | `py-spy` | `nsys` | `torch.profiler` |
| --- | :---: | :---: | :---: | :---: | :---: |
| Live attach to running processes (no launch wrapper) | ✅<sup>1</sup> | ✅ | ✅ | ⚠️ | ❌ |
| CPU + CPython GIL + syscall + CUDA on one `CLOCK_MONOTONIC` | ✅ | ❌ | ❌ | ⚠️ | ⚠️ |
| Wait & trigger on rare GPU idle bubbles / stream gaps / spikes | ✅ | ❌ | ❌ | ❌ | ❌ |
| Direct JSON / JSONL output for one-off scripts & RSI loops | ✅ | ❌ | ⚠️ | ❌ | ⚠️ |
| Multi-process & multi-GPU timeline alignment / rank budgets | ✅ | ⚠️ | ❌ | ✅ | ⚠️ |
| Visual GUI / kernel roofline & hardware counters | ❌<sup>2</sup> | ❌ | ❌ | ✅ | ✅ |

## 📦 Install

### CLI (Linux x86_64, glibc ≥ 2.28)

```bash
pip install xprobe
```
