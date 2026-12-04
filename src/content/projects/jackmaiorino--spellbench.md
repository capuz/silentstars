---
repo: "jackmaiorino/spellbench"
name: "spellbench"
description: "Cross-engine Magic: The Gathering agent protocol and tournament arena"
readmeQualityOk: true
url: "https://github.com/jackmaiorino/spellbench"
homepage: "https://jackmaiorino.github.io/spellbench/"
language: "Python"
languages: ["Python", "Java"]
languagePcts: [68, 23]
topics: ["benchmark", "game-ai", "magic-the-gathering", "reinforcement-learning", "tournament"]
stars: 5
forks: 0
openIssues: 9
closedIssues: 40
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-09-26T20:07:22Z"
lastCommitAt: "2026-12-04T04:36:22Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 56
maintainers: ["jackmaiorino"]
openGraphImageUrl: "https://opengraph.githubassets.com/4dcb8ade4a3bea9563ae4b4ac7dad280f5fbefa4102cd63635f4c77a8899f3d8/jackmaiorino/spellbench"
---

# spellbench

A cross-engine Magic: The Gathering agent protocol and tournament arena.

**Leaderboard:** [jackmaiorino.github.io/spellbench](https://jackmaiorino.github.io/spellbench/) rates
Magic: The Gathering AI bots, with every Elo re-derived from committed match ledgers. The
[mtg-kernel](https://github.com/jackmaiorino/mtg-kernel) rules engine and its reinforcement-learning stack are
developed alongside Spellbench.

Independently built rules engines (mtg-kernel, gorge, XMage, Manafold) and
independently built bots meet here: one wire protocol
(`spec/SPELLBENCH_PROTOCOL_V2.md`) and one arena that pairs bots, adjudicates
games, and publishes ratings per format.

The v1 spec stays for reference; committed v1 runs still validate through
the frozen legacy reader.

- `spec/`: the protocol authority. Engine-neutral; intended to become
  community-governed.
- `goldens/`: protocol conformance transcripts.
- `python/spellbench/`: reference implementation of both protocol roles,
  plus the arena (runner, bot registry, ratings, leaderboard).

## Quickstart

Needs Python 3.11+ and uv 0.11.29 or newer.
