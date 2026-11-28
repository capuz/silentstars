---
repo: "VA00/SymbolicRegressionPackage"
name: "SymbolicRegressionPackage"
description: "Basic building blocks for brute-force and random symbolic regression methods in Mathematica"
readmeQualityOk: true
url: "https://github.com/VA00/SymbolicRegressionPackage"
language: "Wolfram Language"
languages: ["Wolfram Language"]
languagePcts: [56]
stars: 180
forks: 27
openIssues: 5
closedIssues: 1
watchers: 7
contributors: 2
recentReleases: 0
createdAt: "2016-02-15T16:49:15Z"
lastCommitAt: "2026-11-28T12:08:15Z"
lastReleaseAt: "2026-04-25T12:24:53Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 60
undervaluedScore: 20
maintainers: ["VA00"]
openGraphImageUrl: "https://opengraph.githubassets.com/d17b19c4ed9a5e03b61a132ce08083b96cdb96ef2ead32293b14f7267d2a75d5/VA00/SymbolicRegressionPackage"
---

# SymbolicRegressionPackage

Wolfram Mathematica package for brute-force symbolic regression: exhaustive search over expression trees built from user-specified constants, unary functions, and binary operations.

## Core functionality

- `RecognizeConstant[x]` — identify an analytic formula for a numeric value, searching in order of growing Kolmogorov complexity.
- `RecognizeFunction`, `RecognizeSequence` — same idea for univariate data and integer sequences.
- `RandomExpression[]`, `EnumerateExpressions[]` — generate random or exhaustive expression trees from given building blocks.
- `VerifyBaseSet[constants, functions, operations]` — bootstrapping completeness check: given a set of primitives, verify whether elementary functions can be reconstructed from given primitives.

## Quick start

Check out examples from `SymbolicRegressionPackage_Examples.nb`.
