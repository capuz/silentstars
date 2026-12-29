---
repo: "wadezigh96/HabitScanner"
name: "HabitScanner"
description: "Paste a contract address, get risky patterns + a fix for each finding. Keyless scanner for EVM, Solana, NEAR, Sui, Zcash, Stellar, Injective, TON, Aptos, Tron + Solidity/Rust/Move/TON source. Not an audit."
readmeQualityOk: true
url: "https://github.com/wadezigh96/HabitScanner"
homepage: "https://habitscanner.onrender.com"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["aptos", "mcp", "near", "python", "security-scanner", "smart-contract", "solana", "solidity", "stellar", "sui"]
stars: 13
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-26T04:06:09Z"
lastCommitAt: "2026-12-29T15:45:30Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["wadezigh96"]
openGraphImageUrl: "https://opengraph.githubassets.com/01772ac8a902b32ff83b715b46d6ae5f7d1454c530074c9e7e6fb196cb8930d0/wadezigh96/HabitScanner"
---

# HabitScanner

**Paste a contract address. Get the risky patterns, why they matter,
and a fix for each one.**

**[Live demo](https://habitscanner.onrender.com)** ·
**[MCP endpoint](https://habitscanner.onrender.com/mcp)** ·
[Scoring](https://github.com/wadezigh96/HabitScanner/blob/HEAD/docs/SCORING.md) ·
[Architecture](https://github.com/wadezigh96/HabitScanner/blob/HEAD/docs/ARCHITECTURE.md) ·
[Changelog](https://github.com/wadezigh96/HabitScanner/blob/HEAD/CHANGELOG.md)

HabitScanner is a free, keyless contract risk scanner for **10 address
kinds** (EVM across **9 chains**, plus Solana, NEAR, Sui, Zcash,
Stellar, Injective, TON, Aptos and Tron) plus **pasted source**
(Solidity, Rust incl. NEAR/Zcash flavors, Move, TON) — 16 scan kinds
in total. Every
finding carries a severity, a confidence, the evidence line, a plain
explanation, and a concrete fix snippet. Results get a 0–100 score
with a grade — and when a scan cannot actually check anything (wallet
pasted instead of a contract, upstream API down, shielded address),
it says so and returns **no score** instead of a fake "safe" grade.
