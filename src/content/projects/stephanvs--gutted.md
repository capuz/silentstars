---
repo: "Stephanvs/gutted"
name: "gutted"
description: "reverse engineering toolkit using blood"
readmeQualityOk: true
url: "https://github.com/Stephanvs/gutted"
homepage: "https://gutted.dev"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["blood-lang", "reverse-engineering-api", "reverse-engineering-automation", "reverse-engineering-tool", "reverse-engineer-anything"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-24T15:38:52Z"
lastCommitAt: "2026-12-28T12:15:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 43
maintainers: ["Stephanvs"]
openGraphImageUrl: "https://opengraph.githubassets.com/40fbd369ac5ea2e58ec5de4cd4be49e2de842d4b918c2409a0cd40084e010194/Stephanvs/gutted"
---

# Gutted

Gutted is a reverse engineering toolkit written in [Blood](https://github.com/anomalyco/blood). You give it a compiled program, and it shows you what the program does, without the source code.

The goal is to do everything that Ghidra and IDA Pro do. That means loading any executable, disassembling it, finding its functions and data types, and turning the machine code back into code that a person can read.

> **Note**
>
> Gutted is under development. The command loads ELF, PE and Mach-O programs, finds functions and prints disassembly. The [decompiler](https://github.com/Stephanvs/gutted/blob/HEAD/docs/decompiler/README.md) handles integers, pointers and [scalar floating-point arithmetic](https://github.com/Stephanvs/gutted/blob/HEAD/docs/decompiler/README.md#read-floating-point-arithmetic) on x86-64, AArch64 and Linux RV64 (LP64, LP64F and LP64D). Check unfamiliar results against the instructions. The [feature scoreboard](https://github.com/Stephanvs/gutted/blob/HEAD/docs/features.md) tracks coverage.

## Try it

You need [Blood](https://github.com/anomalyco/blood#get-started) 0.0.25, which needs Clang 16 or newer.
