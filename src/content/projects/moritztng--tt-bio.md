---
repo: "moritztng/tt-bio"
name: "tt-bio"
description: "Protein structure prediction, binding affinity, protein design, protein language models, and virtual-cell perturbation (CellGemma) on Tenstorrent Blackhole and Wormhole hardware, from one card to a Galaxy server."
readmeQualityOk: true
url: "https://github.com/moritztng/tt-bio"
homepage: "https://moritztng.github.io/tt-bio/"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["computational-biology", "drug-discovery", "protein-design", "protein-language-models", "protein-structure-prediction", "tenstorrent", "binding-affinity", "virtual-cell"]
stars: 147
forks: 18
openIssues: 1
closedIssues: 19
watchers: 3
contributors: 71
recentReleases: 0
createdAt: "2025-03-23T21:08:48Z"
lastCommitAt: "2026-12-22T08:56:41Z"
lastReleaseAt: "2026-07-20T03:01:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 46
maintainers: ["moritztng"]
openGraphImageUrl: "https://opengraph.githubassets.com/de152b381311a9cacd472bef8b17a1cbc8baa46a9ff06e7cee901fbe60abcd3d/moritztng/tt-bio"
---

```text
████████╗████████╗        ██████╗  ██╗  ██████╗
╚══██╔══╝╚══██╔══╝        ██╔══██╗ ██║ ██╔═══██╗
   ██║      ██║    █████╗ ██████╔╝ ██║ ██║   ██║
   ██║      ██║    ╚════╝ ██╔══██╗ ██║ ██║   ██║
   ██║      ██║           ██████╔╝ ██║ ╚██████╔╝
   ╚═╝      ╚═╝           ╚═════╝  ╚═╝  ╚═════╝
```

> **Important**
>
> **TT-Boltz is now TT-Bio**

TT-Bio runs biomolecular structure prediction, protein design and protein language models on
Tenstorrent Blackhole and Wormhole hardware, on one card or many (a QuietBox has 4 cards, a Galaxy
server 32).

Every release checks each model against its official reference implementation
([parity results](https://github.com/moritztng/tt-bio/blob/HEAD/docs/implementation-parity.md)). Throughput and cost per prediction against
NVIDIA DGX systems are on [tt-bio.com](https://tt-bio.com/benchmarks/).

Each runs as `tt-bio <command> --model <name>`:
