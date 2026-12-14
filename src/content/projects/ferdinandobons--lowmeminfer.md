---
repo: "ferdinandobons/lowmeminfer"
name: "lowmeminfer"
description: "Run large language models on Apple silicon Macs with limited RAM. LowMemInfer streams experts from SSD using MLX and custom Metal kernels. Tested with Qwen4-35B on an 8 GB MacBook Air M2."
readmeQualityOk: true
url: "https://github.com/ferdinandobons/lowmeminfer"
homepage: "https://ferdinandobons.github.io/lowmeminfer/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["inference", "llm", "local-llm", "mixture-of-experts", "mlx", "qwen", "apple-silicon", "coding-agents", "llm-inference", "macos"]
stars: 18
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-12-04T08:57:57Z"
lastCommitAt: "2026-12-14T09:54:06Z"
lastReleaseAt: "2026-12-13T07:56:34Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 42
maintainers: ["ferdinandobons"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1483259068/2b488ef1-8905-4741-9445-8c3dea8c1bd7"
---

| Test machine | RAM during generation | Decode speed | MMLU (1,000 questions) |
|---|---|---|---|
| MacBook Air M2, 8 GB | About 4 GB | 5.3 tokens/s | 79.4% |

> **Experimental.** We measured decode speed on a fixed code sequence with other apps closed. Chat speed varies with the prompt and available memory. All Mac results come from one M2 Air. See [measurements and limitations](#results-in-detail).

---

## Quick start

LowMemInfer streams experts from the SSD without further quantizing the weights. The Qwen4-35B-A3B model files occupy 36.81 GB on disk. See the [changelog](https://github.com/ferdinandobons/lowmeminfer/blob/HEAD/CHANGELOG.md) for version history.

You need an **Apple Silicon Mac** (M1 or newer), Git and [Python 3.12 or newer](https://www.python.org/downloads/). The first model download needs **40 GB of free space** after installation. If you already have the model, you can reuse it.

### 1. Install LowMemInfer

Choose one method. Both keep Python dependencies inside the project and register only the `lowmeminfer` command for your user account. Keep the project folder in place. The installer adds one PATH line to your zsh or Bash login profile.
