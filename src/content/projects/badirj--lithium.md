---
repo: "badirj/lithium"
name: "lithium"
description: "Open-source on-device AI inference engine: memory budgets, explained plans, lossless MoE expert streaming"
readmeQualityOk: true
url: "https://github.com/badirj/lithium"
language: "Rust"
languages: ["Rust"]
languagePcts: [77]
topics: ["android", "gguf", "inference", "llama-cpp", "llm", "mixture-of-experts", "on-device-ai", "rust"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-27T21:26:29Z"
lastCommitAt: "2026-12-28T14:03:56Z"
lastReleaseAt: "2026-12-27T23:03:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 42
maintainers: ["badirj"]
openGraphImageUrl: "https://opengraph.githubassets.com/fffb6be7dfb53a9c1be3d1f5f32f93543738cff49c4a4bf55c50dbc12d8ebe44/badirj/lithium"
---

# Lithium

**More intelligence. Less hardware.** An open-source engine that runs language models on phones,
laptops and small computers inside a fixed memory budget.

Lithium does not reimplement matrix multiplication. The kernels come from
[llama.cpp](https://github.com/ggml-org/llama.cpp), unmodified. Lithium is the runtime around them:
it measures the device, plans a configuration and explains it, keeps every model inside one memory
ledger, and streams the experts of mixture-of-experts (MoE) models from storage when they do not
fit in RAM.

> **Status: 0.2, experimental.** It works on desktop CPUs and is tested on every commit on Linux,
> macOS and Windows. Android and iOS builds are produced in CI. **No physical phone has been tested
> yet**, so there are no phone performance claims here. See [what works](#what-works).

## Try it

You need Rust, CMake and a C++17 compiler.

```sh
git clone --recurse-submodules --shallow-submodules https://github.com/badirj/lithium
cd lithium
cargo build --release -p lithium-cli --features native

./target/release/lithium models download qwen3-0.6b      # 378 MiB, Apache-2.0
./target/release/lithium run qwen3-0.6b --stats
```
