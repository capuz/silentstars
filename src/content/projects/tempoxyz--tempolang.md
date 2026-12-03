---
repo: "tempoxyz/tempolang"
name: "tempolang"
description: "Project-specific languages for a correct, fast Tempo node"
readmeQualityOk: true
url: "https://github.com/tempoxyz/tempolang"
language: "Teal"
languages: ["Teal", "Lean"]
languagePcts: [57, 26]
stars: 17
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 22
recentReleases: 0
createdAt: "2026-11-12T20:04:16Z"
lastCommitAt: "2026-12-03T02:42:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 38
maintainers: ["gakonst", "0xalpharush"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e47d05cf3925c22b411d7c2f041c3fa5e519f1f4411974f408303e6ff7130af/tempoxyz/tempolang"
---

# tempolang

tempolang is a set of small languages, and their compiler, for building a Tempo
node in which Tempo's invariants are compiler checks. The compiler is written in
tempolang itself. Every program is checked first, then compiled to native x86-64
code. The interpreter for the same source is the executable spec, and native
code is tested against it.

```mermaid
flowchart LR
    src["tl-ledger / tl0 source"] --> check["checker + prover<br/>overflow, invariants, units,<br/>sessions, @total"]
    check --> interp["interpreter<br/>(executable spec)"]
    check --> gen["x86-64 code generator"] --> elf["native ELF"]
    interp <-->|"same results<br/>DST from a seed, fuzzing"| elf
    elf <-->|"differential oracle"| rust["Tempo's Rust precompiles"]
```
