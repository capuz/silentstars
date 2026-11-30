---
repo: "paiml/aprender"
name: "aprender"
description: "Next Generation Machine Learning, Statistics and Deep Learning in PURE Rust"
readmeQualityOk: true
url: "https://github.com/paiml/aprender"
homepage: "https://paiml.github.io/aprender/"
language: "Rust"
languages: ["Rust"]
languagePcts: [74]
topics: ["deep-learning", "ml", "models", "rust", "statistics", "sovereign-ai", "paiml-monorepo"]
stars: 144
forks: 27
openIssues: 152
closedIssues: 3713
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2025-11-18T09:42:05Z"
lastCommitAt: "2026-11-30T19:20:11Z"
lastReleaseAt: "2025-11-27T16:04:01Z"
status: "thriving"
tags: []
healthScore: 99
undervaluedScore: 46
maintainers: ["noahgift", "paiml-fleet[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/51c45a9baf47c031186d8a3d18e54ef106a57798d000843ec3cf97179df49971/paiml/aprender"
---

---
schema_version: "1.0"
kind: library
entrypoints: [crates/aprender-contracts-cli]
contract_count: 1837
---

## Quick Start

The first run: run a model, list it, serve it, ask it a question over HTTP, and remove it. Install the CLI first (see [Install](#install)); the HTTP step uses `curl`. These are the target commands of the 0.78.0 first-run plan ([#7477](https://github.com/paiml/aprender/issues/7477)). Not all of them work on `apr 0.75.4` yet.

```text
M=Qwen/Qwen2.5-Coder-0.5B-Instruct

apr run hf://$M "Explain quicksort in three sentences." --temperature 0
apr list

apr serve run $M --port 18080 &
# wait until the server answers on /health, then ask
curl -sf localhost:18080/v1/chat/completions -H content-type:application/json \
  -d '{"model":"'$M'","messages":[{"role":"user","content":"What is 2+2?"}]}'

apr rm $M
```

The server started with `&` keeps running until you stop it (`kill %1`).

## What is Aprender?

A complete ML framework in pure Rust. One `cargo install`, one `apr` binary,
the full model lifecycle — inference, training, quantization, profiling,
publishing — all backed by YAML provable contracts that fail CI on drift.
