---
repo: "paiml/aprender"
name: "aprender"
description: "Next Generation Machine Learning, Statistics and Deep Learning in PURE Rust"
readmeQualityOk: true
url: "https://github.com/paiml/aprender"
homepage: "https://paiml.github.io/aprender/"
language: "Rust"
languages: ["Rust"]
languagePcts: [75]
topics: ["deep-learning", "ml", "models", "rust", "statistics", "sovereign-ai", "paiml-monorepo"]
stars: 150
forks: 27
openIssues: 83
closedIssues: 4087
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2025-11-18T09:42:05Z"
lastCommitAt: "2026-12-09T16:55:50Z"
lastReleaseAt: "2025-11-27T16:04:01Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 46
maintainers: ["paiml-fleet[bot]", "noahgift"]
openGraphImageUrl: "https://opengraph.githubassets.com/e5bd6d61c061e83480a72946ee81f94955c4f6258e2f28cb73c2667cce4c804d/paiml/aprender"
---

---
schema_version: "1.0"
kind: library
entrypoints: [crates/aprender-contracts-cli]
contract_count: 1837
---

# aprender

Next-generation ML framework in pure Rust — `cargo install aprender` for the `apr` CLI

## What it is

A machine-learning framework in pure Rust. One `cargo install` gives you `apr`, a single binary that runs, serves, fine-tunes, quantizes and inspects models in GGUF, SafeTensors and its own `.apr` format. The same code is available as a Rust library.

## Install

```console
cargo install aprender  # CPU build, no GPU backend
```

The default build is CPU only. GPU backends and the training and visualization extras are feature flags. A pre-built binary for Linux (x86_64 and aarch64) has an installer that verifies the release archive against its published checksum; download it and read it before you run it.

```console
cargo install aprender --features cuda
cargo install aprender --features full
curl -LsSf https://paiml.com/apr/install.sh -o install.sh
sh install.sh
```

First run, with a model fetched from Hugging Face:

```console
apr run hf://Qwen/Qwen2.5-Coder-0.5B-Instruct "Explain quicksort." --temperature 0
```
