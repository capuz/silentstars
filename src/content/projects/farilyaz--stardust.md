---
repo: "farilyaz/Stardust"
name: "Stardust"
description: "Eating Stockfish For Lunch and Reckless For Dinner"
readmeQualityOk: true
url: "https://github.com/farilyaz/Stardust"
homepage: "https://stardustchess.online"
language: "Rust"
languages: ["Rust", "C"]
languagePcts: [46, 24]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-10-08T16:52:32Z"
lastCommitAt: "2026-12-10T15:55:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 43
maintainers: ["farilyaz", "vercel[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/11f195c9f9612d5338089de0e75ae68c26109ea5be072b9542ce15330a838d70/farilyaz/Stardust"
---

A chess engine written from scratch in Rust.<br>

---

Stardust uses a small neural network to judge positions and a learned pruning system to decide which moves are worth searching deeply. It plays at roughly **3000 Elo** on Stockfish's strength scale. That isn't a human rating, and full-strength Stockfish is still far ahead.

## What's inside

- **Neural network evaluation (NNUE):** trained only on Stardust's own games. It also reports how sure it is, and the search looks harder where it's unsure.
- **Alpha-beta search:** with the usual pruning tricks and multiple threads.
- **Learned pruning:** 41 search settings tuned by self-play, worth about +160 Elo.
- **Endgame tablebases:** Syzygy files, loaded with `SyzygyPath`.
- **A website:** play, review your games, and watch it fight other engines in the Arena.

## Run it

Install [Rust](https://rustup.rs), then:

```bash
cargo run --release -- serve
```

Open <http://localhost:8080>. To use Stardust in a chess GUI, build it and add `target/release/stardust` as a UCI engine:

```bash
cargo build --release
```
