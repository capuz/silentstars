---
repo: "kixel-ai/rind"
name: "rind"
description: "Vibe coded, formally verified cryptography"
readmeQualityOk: true
url: "https://github.com/kixel-ai/rind"
homepage: "https://rind.kixel.ai"
language: "Lean"
languages: ["Lean", "Rust"]
languagePcts: [66, 25]
stars: 13
forks: 5
openIssues: 20
closedIssues: 323
watchers: 0
contributors: 20
recentReleases: 10
createdAt: "2026-10-27T22:26:18Z"
lastCommitAt: "2026-12-26T23:24:48Z"
lastReleaseAt: "2026-11-15T07:07:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 64
maintainers: ["kixelated"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfca758dc6325750a60d55bd653e8a96cbbbeea4f1297bdc3ec5c45008900307/kixel-ai/rind"
---

Rind pairs fast Rust cryptography with machine-checked proofs, from the API down to assembly.

## What does Lean prove?

Rind proves its cryptography in [Lean][lean], from the Rust API down to the assembly it ships. A proof holds for every possible input, not just the ones a test tries. The work isn’t finished: [coverage][coverage] varies by operation and CPU.

[Aeneas][aeneas] translates the Rust API into Lean, and a model of each CPU instruction says what the assembly does. Rind checks its models against audited semantics, [Arm’s own specification][sail] for AArch64 and [Kraken][kraken] for x86-64, but not every instruction is covered yet. Some assembly arrives already proven, such as [s2n-bignum][s2n]’s.

Like recent LLM-discovered math proofs, LLM slop marked ✓ is as trustworthy as the audited [foundations][trust] it rests on, which are publicly maintained with named human reviewers. Where no such foundation exists, such as an instruction no audited model covers, Rind writes its own model, tests it against real CPUs and emulators, and marks the proof unaudited (?).
