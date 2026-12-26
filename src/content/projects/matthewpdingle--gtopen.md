---
repo: "MatthewPDingle/GTOpen"
name: "GTOpen"
description: "GTOpen — open-source GTO poker solver: heads-up postflop CFR (CPU/CUDA), multiway Preflop Lab with limps & any sizings, player profiling & max-exploitation. Rust + zero-install web UI."
readmeQualityOk: true
url: "https://github.com/MatthewPDingle/GTOpen"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [60, 29]
topics: ["cfr", "cuda", "game-theory", "gto", "poker", "poker-solver", "rust"]
stars: 208
forks: 63
openIssues: 10
closedIssues: 21
watchers: 6
contributors: 13
recentReleases: 0
createdAt: "2026-06-13T02:08:01Z"
lastCommitAt: "2026-12-26T23:42:05Z"
status: "thriving"
tags: []
healthScore: 92
undervaluedScore: 28
maintainers: ["claude", "MatthewPDingle", "gag0712"]
openGraphImageUrl: "https://opengraph.githubassets.com/ea20da04358de22606c3364322f6c988e50b8328de54f26b83c1280438f8e5ab/MatthewPDingle/GTOpen"
---

# GTOpen

An open-source GTO solver for no-limit hold'em that runs on your own machine. It solves heads-up postflop trees exactly, with node locking, aggregate flop reports, turn and river reports and a view that shows why each hand bets. It solves preflop for 2 to 9 players with rake, antes, straddles and ICM, and it checks the hands you played against the solve. Player models built from online hand histories cover the exploitative side.

## What it does

- **Heads-up postflop, solved to the river.** Start from the flop, turn or river. Discounted CFR over every combo, with exact card removal and no hand or board abstraction. Your bet-size menu is the only abstraction. Exploitability comes from a true best response and is shown as % of pot.
- **Preflop for 2 to 9 players.** Cash or tournament, with per-seat stacks and side pots, rake and cap under three rake rules, antes or a big blind ante, straddles from UTG, the button or any seat, splash pots, and your own open, 3-bet and 4-bet sizes by seat. Flops are not played out: heads-up flop leaves are priced by a net trained on exact flop solves.
- **Node locking.** Lock combos, a hand class or a whole range at any node.
