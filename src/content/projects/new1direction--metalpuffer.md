---
repo: "New1Direction/metalpuffer"
name: "metalpuffer"
description: "High-performance reinforcement learning on Apple Silicon. Native Metal. Zero dependencies."
readmeQualityOk: true
url: "https://github.com/New1Direction/metalpuffer"
language: "Objective-C++"
languages: ["Objective-C++", "Metal"]
languagePcts: [48, 23]
topics: ["apple-silicon", "cpp", "metal", "mingru", "ppo", "reinforcement-learning", "deep-reinforcement-learning", "gpu-computing", "robotics", "silicon"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-15T05:56:06Z"
lastCommitAt: "2026-12-16T16:19:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 24
maintainers: ["New1Direction", "Kabukich0"]
openGraphImageUrl: "https://opengraph.githubassets.com/08dca089c0b6fab97f49b52e3cf3f26b4e2a27fd4b54e01442363c0c47efcfc6/New1Direction/metalpuffer"
---

MetalPuffer is a standalone reinforcement learning engine for Apple Silicon, written in C11, Objective-C++ and Metal. It is inspired by Joseph Suarez's [PufferLib](https://github.com/PufferAI/PufferLib) (upstream) and is Ocean-compatible. It is not a fork and not a replacement for PufferLib.

Train a policy, evaluate a checkpoint or add your own simulation in C11 or Metal. The trainer uses only macOS system frameworks.

[Build](#build) · [Training examples](#training-examples) · [CLI reference](#cli-flag-reference) · [Benchmark results](https://github.com/New1Direction/metalpuffer/blob/HEAD/bench/RESULTS.md) · [Self-play study](https://github.com/New1Direction/metalpuffer/blob/HEAD/bench/logs/h2h-b48/README.md)

## Quick start

With the Xcode Command Line Tools installed, run these commands from the repository root.

```bash
make
./metalpuffer --env squared --arch mlp --layers 1 --hidden 64 \
  --num-envs 16384 --bptt 16 --epochs 1 --minibatches 1 \
  --total-steps 40000000 --no-tui
```
