---
repo: "leanprover/con-ron"
name: "con-ron"
description: "A rust port of con-leche"
readmeQualityOk: true
url: "https://github.com/leanprover/con-ron"
language: "Lean"
languages: ["Lean"]
languagePcts: [79]
stars: 57
forks: 10
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2026-09-13T19:36:17Z"
lastCommitAt: "2026-12-26T09:08:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 35
maintainers: ["nomeata"]
openGraphImageUrl: "https://opengraph.githubassets.com/665585614ea0de121dd5fcd5176f0148cfe6c7e74ebb42237721e069108637f3/leanprover/con-ron"
---

# con-ron – con-leche in Rust

This is the external Lean checker [con-leche](https://github.com/leanprover/con-leche), ported to Rust very closely.

This was written by AI under supervision from Joachim Breitner at the [Lean FRO](https://lean-fro.org/). This README is genuinely human written; the rest of the repository is not. The file [`OVERVIEW.md`](https://github.com/leanprover/con-ron/blob/HEAD/OVERVIEW.md) contains a much more detailed, AI written exposition of the project. 

## Goal

The point of this exercise is that with `con-leche` having a [formal consistency proof](https://github.com/leanprover/con-leche/blob/4c8bec92ec5d12cecf118413a0171bf0a828cad4/ConLeche/Model/PureChecker.lean#L41-L47), any remaining unsoundness bugs are most likely found in Lean’s compiler or runtime (including the bignum library used). Such a bug will very unlikely exist in the Rust compiler or runtime at the same time, so by checking a proof with both `con-leche` and `con-ron`, you gain a high level of protection against that class of bugs.

It is also a goal of con-ron to have good performance; verified code should not be slower than unverified.
