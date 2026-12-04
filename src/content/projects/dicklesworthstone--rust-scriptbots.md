---
repo: "Dicklesworthstone/rust_scriptbots"
name: "rust_scriptbots"
description: "Deterministic artificial-life simulator in Rust: agent-based evolution with pluggable brain implementations, GPU-accelerated UI, DuckDB analytics, and LLM-in-the-loop experimentation"
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/rust_scriptbots"
language: "Rust"
languages: ["Rust"]
languagePcts: [89]
topics: ["artificial-life", "evolution", "gpu", "rust", "simulation"]
stars: 12
forks: 1
openIssues: 2
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2025-10-21T16:01:38Z"
lastCommitAt: "2026-12-04T03:40:57Z"
lastReleaseAt: "2026-11-13T04:54:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 76
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://opengraph.githubassets.com/aa1d6ad5f89729d8002058331310fcd088aa365c200aa02a9334bc50220043e4/Dicklesworthstone/rust_scriptbots"
---

## Rust ScriptBots

ScriptBots is a modern Rust reimagining of Andrej Karpathy’s classic agent-based evolution simulator. Our goal is a faithful, deterministic port with a GPU-accelerated UI, pluggable brain implementations, and first-class analytics. This is a multi-crate Cargo workspace separating simulation core, renderer-neutral runtime protocol, brains, storage, rendering, and the application shell.

The authoritative roadmap is `PLAN_TO_REARCHITECT_AND_REVIVE_RUST_SCRIPTBOTS.md`. The older GPUI port plan is retained as historical design evidence, and a sibling WebAssembly plan lives in `PLAN_TO_CREATE_SIBLING_APP_CRATE_TARGETING_WASM.md`.

### Play Meadow in your browser

[Open ScriptBots](https://scriptbots.org/) to watch Evolved Meadow resume at
tick 504,608 with 301 living creatures on the full 6,000 × 3,000 field.
Orbit, pan, zoom and follow individual creatures. The Rust simulation runs
locally in WebAssembly and keeps running in the loaded tab after it goes
offline. The [website source and build instructions](https://github.com/Dicklesworthstone/rust_scriptbots/blob/HEAD/web/README.md) live in
this repository.
