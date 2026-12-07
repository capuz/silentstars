---
repo: "kent-tokyo/chematic"
name: "chematic"
description: "A pure-Rust cheminformatics library targeting RDKit feature parity — zero C/C++ by default."
readmeQualityOk: true
url: "https://github.com/kent-tokyo/chematic"
homepage: "https://kent-tokyo.github.io/chematic/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [73, 25]
topics: ["cheminformatics", "chemistry", "drug-discovery", "fingerprints", "molecular-descriptor", "rdkit", "smiles"]
stars: 37
forks: 5
openIssues: 0
closedIssues: 172
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2026-05-26T12:32:40Z"
lastCommitAt: "2026-12-07T13:35:46Z"
lastReleaseAt: "2026-08-01T12:42:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 44
maintainers: ["kent-tokyo", "dependabot[bot]", "electrosenpai"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd03110a14ef4ee057c4cb6f5602c49ba270f04f9589a41a8b1c9b6c9ac00e6c/kent-tokyo/chematic"
discussionCount: 0
---

# chematic

chematic is a pure-Rust cheminformatics library for searching, analyzing, and drawing molecular structures.
Python, Rust, Node.js, and browser applications share the same Rust core.

Its aim is **formally specified, independently validated kernels**: results are
checked against machine-checked mathematical specifications and independent
reference implementations, not only against another toolkit's output. Each
claim below says which of these it rests on. [How correctness is established](#how-correctness-is-established)

[日本語](https://github.com/kent-tokyo/chematic/blob/HEAD/README_ja.md) · [中文](https://github.com/kent-tokyo/chematic/blob/HEAD/README_zh.md) · [Documentation](https://kent-tokyo.github.io/chematic/) · [Playground](https://kent-tokyo.github.io/chematic/playground/)

## Install

```bash
pip install chematic
cargo add chematic --features "smiles,perception,chem,threed,fp"
npm install @kent-tokyo/chematic
```

The Python wheels install without a C/C++ compiler. In the browser, WebAssembly processes molecules on the user's device.
