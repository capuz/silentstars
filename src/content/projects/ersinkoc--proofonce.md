---
repo: "ersinkoc/proofonce"
name: "proofonce"
description: "Prove TypeScript functions against contracts written in the code, once, instead of testing them on every build"
readmeQualityOk: true
url: "https://github.com/ersinkoc/proofonce"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["design-by-contract", "formal-verification", "rust", "smt", "typescript", "z3"]
stars: 8
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-24T13:51:11Z"
lastCommitAt: "2026-12-27T15:29:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 46
maintainers: ["ersinkoc"]
openGraphImageUrl: "https://opengraph.githubassets.com/2bb26e571862b453e77909ca78415695e617e1540bbbd89b3aab3070d4493c74/ersinkoc/proofonce"
---

# proofonce

**Write the contract inside the function, prove it once, and stop re-running tests for it.**

[proofonce.oxog.dev](https://proofonce.oxog.dev) shows the idea in one picture that you can click on.

proofonce checks TypeScript functions against contracts written in the code. It does not try examples. It asks the [Z3](https://github.com/Z3Prover/z3) solver whether *any* input can break the function, and there are three possible answers:

- **Proved:** no input within the contract breaks it.
- **Refuted:** here is an input that does, and it was executed to make sure.
- **Undecided:** neither could be shown. This never counts as proved.

When a function is wrong, proofonce looks for a small edit that fixes it and only shows edits that pass the full proof.

> **Status: early prototype.** It verifies a small subset of TypeScript, listed [below](#what-it-can-verify). Code outside the subset is an error, never silently skipped.
