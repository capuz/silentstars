---
repo: "kent-tokyo/chematic"
name: "chematic"
description: "A pure-Rust cheminformatics library targeting RDKit feature parity — zero C/C++ by default."
readmeQualityOk: true
url: "https://github.com/kent-tokyo/chematic"
homepage: "https://kent-tokyo.github.io/chematic/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [72, 25]
topics: ["cheminformatics", "chemistry", "drug-discovery", "fingerprints", "molecular-descriptor", "rdkit", "smiles"]
stars: 38
forks: 5
openIssues: 0
closedIssues: 179
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2026-05-26T12:32:40Z"
lastCommitAt: "2026-12-17T22:53:47Z"
lastReleaseAt: "2026-08-01T12:42:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 45
maintainers: ["kent-tokyo", "dependabot[bot]", "BridgEnzo"]
openGraphImageUrl: "https://opengraph.githubassets.com/c404f66aac38ba63ae6c0e8b6617ef37425a2d0dc0ab7fd905e3ef4c5f0487e5/kent-tokyo/chematic"
discussionCount: 0
---

# chematic

chematic is a pure-Rust cheminformatics library for searching, analyzing, and drawing molecular structures.
Python, Rust, Node.js, and browser applications share the same Rust core.

> **chematic 1.3.5 screened one million ChEMBL molecules against 100 SMARTS patterns in 14.05 seconds. All 100 million decisions agreed with RDKit.**

Its aim is **formally specified, independently validated kernels**: results are
checked against machine-checked mathematical specifications and independent
reference implementations, not only against another toolkit's output. Each
claim below says which of these it rests on. [How correctness is established](#how-correctness-is-established)

[日本語](https://github.com/kent-tokyo/chematic/blob/HEAD/README_ja.md) · [中文](https://github.com/kent-tokyo/chematic/blob/HEAD/README_zh.md) · [Documentation](https://kent-tokyo.github.io/chematic/) · [Playground](https://kent-tokyo.github.io/chematic/playground/)

## Speed

We ran each published Python wheel once per workload on one Apple M4, using a single thread. Both processed every row. Morgan fingerprint hashes matched on every row, and TPSA values agreed within 1e-9.
