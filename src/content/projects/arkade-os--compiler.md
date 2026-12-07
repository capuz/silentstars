---
repo: "arkade-os/compiler"
name: "compiler"
description: "A high-level language that compiles to Arkade Script for building Bitcoin-native smart contracts with Arkade"
readmeQualityOk: true
url: "https://github.com/arkade-os/compiler"
homepage: "https://arkade.run"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
stars: 17
forks: 5
openIssues: 19
closedIssues: 36
watchers: 1
contributors: 12
recentReleases: 5
createdAt: "2025-02-25T00:26:33Z"
lastCommitAt: "2026-12-07T10:34:03Z"
lastReleaseAt: "2026-12-04T08:57:15Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 75
maintainers: ["d4rp4t", "msinkec"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/938434440/d3dc78ef-f2fa-42d1-8b22-dc5ed91e8aa7"
---

# Arkade Compiler

Arkade Language is a contract language for Bitcoin. You write a contract as a set of spend functions over constructor state.

The compiler, `arkadec`, turns a contract into a JSON artifact. Arkade libraries consume the artifact directly.

The language covers signature and multisig checks, absolute and relative timelocks, transaction introspection, Arkade Assets and asset groups, byte-string parsing, fixed-size arrays, structs, and instantiation of other contracts with `new`.

## Spending paths

Each spending path is enforced in one of two ways:

- **Operator-enforced:** the operator runs the path's Arkade Script before it cosigns.
- **Bitcoin-enforced:** the path uses only Bitcoin Script, so Bitcoin can enforce it alone, as with every party's unilateral exit.

The two kinds of function map onto them, and the artifact carries both kinds of script:

| Function | Compiles to | Defines |
|---|---|---|
| Arkade Script function: a `function` without a modifier | Arkade Script | An operator-enforced path |
| Tapscript function: a `function` marked `tapscript` | An L1 tapscript leaf | A Bitcoin-enforced path, unless it is bound to an Arkade Script or private function |
