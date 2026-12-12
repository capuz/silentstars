---
repo: "tijs/local-model-bench"
name: "local-model-bench"
description: "Reproducible local LLM benchmarks on affordable Apple Silicon Macs: synthetic Peixinho workflows, isolated Python automation, tool use, speed, memory and cache behavior with Mei/MLX and llama.cpp."
readmeQualityOk: true
url: "https://github.com/tijs/local-model-bench"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [51, 40]
topics: ["apple-silicon", "benchmarking", "llama-cpp", "llm-evaluation", "local-llm", "mlx", "tool-calling"]
stars: 10
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-08-23T15:29:25Z"
lastCommitAt: "2026-12-12T21:30:05Z"
lastReleaseAt: "2026-11-01T09:22:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 50
maintainers: ["tijs"]
openGraphImageUrl: "https://opengraph.githubassets.com/2acc78aab6b5d50b897586194b2f254bd802e3a22cdff1ad4843d9e2543b0fe3/tijs/local-model-bench"
---

# local-model-bench

Reproducible local LLM benchmarks on affordable Apple Silicon Macs. Compare
agent task quality, full-run time, memory and tool reliability with **Mei
(Swift/MLX)** and **llama.cpp (GGUF)**. Peixinho is the intended future app;
it is still a design, so the current tests use synthetic household workflows
and real, contained Python automation.

Local benchmark version: [**benchmark-v9.15.0**](https://github.com/tijs/local-model-bench/blob/HEAD/docs/releases/benchmark-v9.15.0.md).

## Active models

**Groot, base Qwen3.6, Ornith 1.5, and Inkling 2 Mini** are the active Mei
lineup. See the [benchmark roster and pinned model revisions](https://github.com/tijs/local-model-bench/blob/HEAD/docs/ROSTER.md)
and the [Mei model cards](https://mei.computer/#models).

The comparison below uses the frozen **benchmark-v9.11.5** method with two
seeds per profile. Its MLX profiles use **Mei 0.11.0** and its GGUF profiles
use pinned llama.cpp builds.
