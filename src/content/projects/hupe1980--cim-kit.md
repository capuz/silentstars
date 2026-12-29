---
repo: "hupe1980/cim-kit"
name: "cim-kit"
description: "A Rust implementation of the IEC Common Information Model for power systems."
readmeQualityOk: true
url: "https://github.com/hupe1980/cim-kit"
homepage: "https://hupe1980.github.io/cim-kit/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["cgmes", "cim", "energy", "iec-61970", "power-systems", "rust"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 5
createdAt: "2026-08-26T11:09:13Z"
lastCommitAt: "2026-12-29T22:48:34Z"
lastReleaseAt: "2026-12-28T18:49:22Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 68
undervaluedScore: 29
maintainers: ["hupe1980"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9dd0127eb7d2fb5d7c0eded6156272b4f46ded66ddd61240d6e238667cd88b8/hupe1980/cim-kit"
---

# cim-kit

**Read, validate, compare and write IEC CIM / CGMES power-grid models: a Rust library and the
`cim` command line.**

`cim-kit` reads, navigates, validates and writes CIM grid models in **CGMES 3.0**
(IEC TS 61970-600-1/-2:2021) and **CGMES 2.4.15**. It exports typed RDF that ENTSO-E's
SHACL shapes accept, and computes difference models between two model states.

It reads both ENTSO-E conformity corpora — 31 CGMES 3.0 model sets and 52 CGMES 2.4.15
archives, 523,842 objects — without an error, and writes each back file for file and value
for value.

📖 **[Documentation](https://hupe1980.github.io/cim-kit/)** ·
🦀 **[API reference](https://docs.rs/cim-kit)**
