---
repo: "zach0028/oxil"
name: "oxil"
description: "Low-level Rust and custom Metal LLM/VLM inference engine for Apple Silicon."
readmeQualityOk: true
url: "https://github.com/zach0028/oxil"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["apple-silicon", "inference-engine", "llm", "local-llm", "metal", "mlx", "rust", "vlm"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-12-12T19:01:30Z"
lastCommitAt: "2026-12-13T18:12:19Z"
lastReleaseAt: "2026-12-13T18:14:48Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 15
maintainers: ["zach0028"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1494263296/775d9191-dae8-4bc5-afcd-73cdfcdc06e5"
discussionCount: 1
---

Written in Rust + C++20 over <code>libmlx</code> with hand-written Metal kernels.

---

## Why OXIL

Running long-context coding agents (`OpenCode`, `Claude Code`) locally on a 64 GB MacBook hits three walls fast:

1. **Memory wall**: unquantized BF16 KV caches blow past 64 GB above `131K` tokens and trigger macOS VM compression (`0.065 tok/s`).
2. **TTFT wall**: editing a file in the middle of a `500K-1M` conversation, hitting `Esc`, switching between parallel agents, or restarting the server forces multi-minute recomputation.
3. **Generic dispatch overhead**: off-the-shelf operator graphs leave unified-memory bandwidth and Metal command-buffer headroom unused.

**OXIL** addresses all three natively on Apple Silicon: **`102-135 tok/s`** lossless coding decode, **`717 tok/s`** prefill, native **photo + video vision**, and **`~1M` (`986.4K`) live tokens inside `43.2 GB` of RAM** (with **`24.1 s`** cold server-restart NVMe SSD resume) on a 2021 Apple M1 Max (64 GB).
