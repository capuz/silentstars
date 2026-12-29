---
repo: "Brontir/NInferno"
name: "NInferno"
description: "High-performance single-GPU inference for (Qwen, Gemma, Nemotron & other) checkpoints and GPUs."
readmeQualityOk: true
url: "https://github.com/Brontir/NInferno"
language: "C++"
languages: ["C++"]
languagePcts: [65]
topics: ["inference", "inference-engine", "inference-optimization", "cuda"]
stars: 9
forks: 0
openIssues: 172
closedIssues: 404
watchers: 0
contributors: 9
recentReleases: 3
createdAt: "2026-09-24T12:48:24Z"
lastCommitAt: "2026-12-29T17:37:41Z"
lastReleaseAt: "2026-12-08T13:05:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 54
maintainers: ["MichaelDementii"]
openGraphImageUrl: "https://opengraph.githubassets.com/f496fde5ba7170133fc8ca8f4bbda9d33c50cb729dda5920877e4ee450ce0672/Brontir/NInferno"
---

# NInferno

**Fast LLM inference on the NVIDIA GPU you already own.**

> **Public beta (0.1.0-beta.3, the newest release).** New in it: [Inkling-2-Mini](#inkling-2-mini)
> with measured speeds, and [Qwen4-35B-A3B](#qwen4-35b-a3b) from the official FP8 checkpoint.
> NInferno runs every day on the cards in our lab, but it is still a beta (the third, after
> 0.1.0-beta.1 and beta.2; 0.1.0 itself is not released yet): expect rough edges on other cards and
> setups. If something breaks or runs slower than the tables below say, please
> [open an issue](https://github.com/Brontir/NInferno/issues) with `ninferno-serve --version` and
> the startup log. [Release notes](https://github.com/Brontir/NInferno/releases/tag/v0.1.0-beta.3).
