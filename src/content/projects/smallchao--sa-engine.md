---
repo: "smallchao/SA-engine"
name: "SA-engine"
description: "Pure Rust Magic: The Gathering rules engine with 33,563 MIT-licensed card scripts (99.1%–99.7% format coverage), zero-dependency core, 4.84 µs clone, and WASM live demo"
readmeQualityOk: true
url: "https://github.com/smallchao/SA-engine"
homepage: "https://smallchao.github.io/SA-engine/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["game-engine", "magic-the-gathering", "mcts", "mtg", "reinforcement-learning", "rules-engine", "rust", "wasm", "webassembly"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-07T11:13:58Z"
lastCommitAt: "2026-12-26T12:00:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 39
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/eea617c49183af4142db2f5caef9f9c31fa86ac17a0fd2c95ef9ca324e16189a/smallchao/SA-engine"
---

---

**SA-engine** implements the *Magic: The Gathering* Comprehensive Rules as a pure, deterministic state machine in Rust. Give it card scripts and player actions; it advances the game and returns the next typed `Decision` plus an ordered stream of `Event`s. There is no AI, no renderer, and no networking inside — so it powers a React/WebAssembly browser table, a native desktop/mobile client, an authoritative multiplayer server, a rules test harness, or a reinforcement-learning / MCTS search loop with equal ease.

Out of the box, the repository bundles **33,563 clean-room card scripts and 865 token/dungeon scripts** under `cards/`, licensed under **MIT** alongside the engine itself. Clone and run a full game in one command.

## Why SA-engine

Most Magic engines grew up tightly coupled to their UI and AI. Rules code ends up blocking on input threads, half-resolved states leak onto the screen, and "what may this player do now" gets re-implemented in three places that slowly drift apart. SA-engine starts from the other end:
