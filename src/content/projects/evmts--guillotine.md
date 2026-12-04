---
repo: "evmts/guillotine"
name: "guillotine"
description: "An ultra-high performance and flexible EVM. Written in zig"
readmeQualityOk: true
url: "https://github.com/evmts/guillotine"
homepage: "https://guillotine.tevm.sh"
language: "Zig"
languages: ["Zig"]
languagePcts: [53]
stars: 176
forks: 6
openIssues: 2
closedIssues: 384
watchers: 1
contributors: 7
recentReleases: 2
createdAt: "2025-07-09T20:55:49Z"
lastCommitAt: "2026-12-04T19:56:19Z"
lastReleaseAt: "2026-11-27T20:37:17Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 100
undervaluedScore: 47
maintainers: ["roninjin10"]
openGraphImageUrl: "https://opengraph.githubassets.com/410b1d3d2e78241f78bcbf5c3f4bca2d78fb79c878872c0be9662b994874854e/evmts/guillotine"
discussionCount: 1
---

# Guillotine

An Ethereum Virtual Machine written in Zig, built around a register-passing tailcall dispatch engine.

**Status**: `v0.1.1` (Beta). Passes 100% of official Ethereum Execution Spec Tests (`66,652 / 66,652`, Frontier through Osaka, fusions on and off), `116,384 / 116,384` Zig↔Lean 4 differential fuzz vectors, `55` `#audit_proof`-audited Zean direct Zig `0.17.1` AIR → Lean `4.35.0` theorems (24 real Zig kernels), `129` hand-authored Lean 4 theorems across `9` `GuillotineVerify` modules, `101 / 101` SMT proofs (`132` source pins), and `23 / 23` LLVM IR proofs.

## How does it work?

Instead of a bytecode `while` + `switch` loop, Guillotine analyzes contract bytecode once into a flat schedule of 8-byte untagged dispatch items (`Dispatch.Item`). Basic blocks batch static gas and stack bounds checks up front, jump targets resolve through an O(1) dense bitmap table, and common opcode sequences (`PUSH+ADD`, `ISZERO+PUSH+JUMPI`, `DUP+MSTORE`, inline multi-limb `PUSH9`–`PUSH32`) fuse into single handlers.
