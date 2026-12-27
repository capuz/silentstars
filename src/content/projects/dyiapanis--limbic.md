---
repo: "dyiapanis/limbic"
name: "limbic"
description: "Local, self-organising, adaptive memory for Hermes Agents"
readmeQualityOk: true
url: "https://github.com/dyiapanis/limbic"
homepage: "https://hermes-agent.nousresearch.com/marketplace/limbic"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 39
forks: 3
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-08-06T23:58:33Z"
lastCommitAt: "2026-12-27T18:23:59Z"
lastReleaseAt: "2026-11-03T05:41:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 48
maintainers: ["dyiapanis"]
openGraphImageUrl: "https://opengraph.githubassets.com/0297b8f9df06c092821b41359f707a6616cc26ac062e7898d85074b43493d2bf/dyiapanis/limbic"
---

---

## How It Works

Limbic is inspired by the brain's limbic system:

- **Hippocampus** (encoding) — `remember()` embeds, resolves conflicts, and stores
- **Amygdala** (salience) — trust scoring, self-tunes from use
- **Thalamus** (retrieval) — `recall()` searches and gates by relevance
- **Atrophy** — memories superseded, contradicted and unused fade and are progressively forgotten.

The agent sees three tools (`remember`, `recall`, `forget`). The operator sees one file (`limbic.db`). Everything inside is self-organising.

**What it does:**
- Accumulates salient memories through use
- Recalls memories by meaning and relevance
- Adjusts salience dynamically so that memory remains relevant
- Atrophies and purges stale memories
- Attributes memories to a user in multi-user setups

**Beyond recall:**
