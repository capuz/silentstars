---
repo: "kent-tokyo/chematic"
name: "chematic"
description: "Cheminformatics engine with machine-checked proofs (Lean 4) for its core algorithms, RDKit-compatible by default. Rust, Python, WebAssembly. Proofs cover models; the Rust code is tested against them."
readmeQualityOk: true
url: "https://github.com/kent-tokyo/chematic"
homepage: "https://kent-tokyo.github.io/chematic/"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [73, 25]
topics: ["cheminformatics", "chemistry", "drug-discovery", "fingerprints", "molecular-descriptor", "rdkit", "smiles"]
stars: 44
forks: 6
openIssues: 0
closedIssues: 200
watchers: 2
contributors: 7
recentReleases: 0
createdAt: "2026-05-26T12:32:40Z"
lastCommitAt: "2026-12-29T05:37:40Z"
lastReleaseAt: "2026-08-01T12:42:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 45
maintainers: ["kent-tokyo", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/f2202025c4c503691639d1ff695a2c19480fc2ef54cfbc94b6023c2d2b9e10bd/kent-tokyo/chematic"
discussionCount: 0
---

# chematic

**A cheminformatics engine with machine-checked proofs for its core algorithms, and RDKit-compatible results by default.**

chematic searches, analyzes and draws molecular structures. Python, Rust, Node.js and browser applications share one pure-Rust core.

- **Proofs.** They are written in Lean 4 and are about mathematical models of the algorithms, not about the Rust code itself. The Rust code is tested against those models on generated and real molecules. [What is proved and what is not](#how-correctness-is-established) · [Every theorem](https://kent-tokyo.github.io/chematic/reference/formal-verification/)
- **RDKit compatibility.** Default results follow RDKit 2026.09. Documented exceptions keep chematic's own method, such as `Mol.ecfp4()`; `Mol.rdkit_ecfp4()` returns RDKit's bits. On one million ChEMBL molecules and 100 SMARTS patterns, all 100 million decisions agreed. The `rdkit_compat` Python module accepts RDKit-style calls for a documented subset and refuses the rest with an error.
