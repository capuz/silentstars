---
repo: "cenetex/cosyworld"
name: "cosyworld"
description: "A shared, persistent AI MUD with deterministic rules, living world packs, and a card-driven browser."
readmeQualityOk: true
url: "https://github.com/cenetex/cosyworld"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [75, 22]
topics: ["community", "ai", "mud", "persistent-world", "procedural-generation", "rpg", "rust"]
stars: 12
forks: 3
openIssues: 25
closedIssues: 877
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2025-05-23T03:04:40Z"
lastCommitAt: "2026-12-12T18:45:00Z"
lastReleaseAt: "2026-07-17T08:40:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 73
maintainers: ["atimics"]
openGraphImageUrl: "https://opengraph.githubassets.com/b82d1fa9cd5478ccb3968ac86d0d6ce224dc2bb6742db36473fb0af2ba3e2805/cenetex/cosyworld"
---

# CosyWorld

CosyWorld is the engine behind **Lonely Forest**, a persistent adventure you play with cards, alone or with friends. [Play Lonely Forest](https://lonelyforest.com)

## Run it locally

Install Node.js 24+, npm and a Rust toolchain, then from the repository root:

```sh
npm ci
npm run dev
```

Open [the local table](http://127.0.0.1:3102/). `npm run v2:status` checks the server and `npm run v2:stop` stops it. Set `OPENROUTER_API_KEY` for hosted dialogue; without it a line shows "…".

For a local model:

```sh
cargo run --locked --release --manifest-path v2/orchestrator-rust/Cargo.toml \
  --features local-tooling -- local prepare --model gemma3:4b
cargo run --locked --release --manifest-path v2/orchestrator-rust/Cargo.toml \
  --features local-tooling,embedded-llama -- local
```

Then open [the local model table](http://127.0.0.1:3110/). See [ARCHITECTURE.md](https://github.com/cenetex/cosyworld/blob/HEAD/ARCHITECTURE.md) for how it fits together.

[MIT License](https://github.com/cenetex/cosyworld/blob/HEAD/LICENSE)
