---
repo: "lalalune/hyperliquid-source"
name: "hyperliquid-source"
description: "Independent Hyperliquid reconstruction research: verified binary evidence, pinned source references, and reproducible static analysis."
readmeQualityOk: true
url: "https://github.com/lalalune/hyperliquid-source"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [72, 26]
stars: 129
forks: 124
openIssues: 112
closedIssues: 6007
watchers: 1
contributors: 87
recentReleases: 0
createdAt: "2026-10-28T10:26:04Z"
lastCommitAt: "2026-12-27T18:27:39Z"
status: "thriving"
tags: ["solo_builder", "fork_magnet"]
healthScore: 97
undervaluedScore: 39
maintainers: ["lalalune", "NubsCarson", "AndreyJackKali"]
openGraphImageUrl: "https://opengraph.githubassets.com/660884c36012a196543048ec85dc7e197a68d0aefb0202ccb49df63ef84d59ff/lalalune/hyperliquid-source"
---

# Hyperliquid Source

We're rebuilding Hyperliquid's Linux x86-64 node, release #115, as open-source Rust.

## Live completion tracker

Updated hourly from `research/progress.json` and `research/catalogue/byte-coverage.json` at 2026-12-27 17:02 UTC on [`bc975ea804`](https://github.com/lalalune/hyperliquid-source/commit/bc975ea80457b25a348d38f018234a26c14e4221). History: [tracker packet](https://github.com/lalalune/hyperliquid-source/blob/HEAD/research/work-items/RE-001-node115-swarm-progress-tracker/history.tsv).

- **Acceptance gates: 72/92 (78.26%).** 3/23 components have every gate closed (serialization, storage, constants). Gates still open on the others: `identity`.
- **Byte identity of #115 `.text`: 77,356,529/83,719,936 bytes raw-equal (92.399%)**, +75,729 bytes since the previous update. Compared bytes: 78,764,050 (94.080%).
- Unwind starts with a comparison window: 134,317/135,313 (99.26%). Commits on `main` in the last hour: 16.

Byte figures include open-source dependency windows; see the generated tables below for the first-party split. A raw-equal percentage over registered windows is not a full-component denominator.
