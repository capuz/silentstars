---
repo: "Carbon-Twelve-C12/supernova"
name: "supernova"
description: "PoW chain written in Rust"
readmeQualityOk: true
url: "https://github.com/Carbon-Twelve-C12/supernova"
homepage: "https://supernovanetwork.xyz"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
stars: 21
forks: 4
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2024-11-23T09:32:27Z"
lastCommitAt: "2026-12-20T14:57:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 61
maintainers: ["mjohnson518"]
openGraphImageUrl: "https://opengraph.githubassets.com/56ec9f400f5364a1680c3417d4acea756ce5fd0fcc116b5ab0df1be0ec651e78/Carbon-Twelve-C12/supernova"
---

# Supernova (`SNV`)

**Quantum-Resistant, Verifiably Green Proof-of-Work Blockchain**

---

Supernova (`SNV`) is a fair-launch, open-source Layer-1 Proof-of-Work blockchain written in Rust. It replaces classical elliptic-curve cryptography at the consensus layer with finalized **NIST post-quantum standards (FIPS 203/204/205)** and combines **SHA3-512 Proof-of-Work** with voluntary **REC/GO verifiable green-mining provenance**.

## Fair Launch & Monetary Policy

| Parameter | Specification |
|---|---|
| **Ticker** | `SNV` (`tSNV` on testnet) |
| **Hard Supply Cap** | `42,000,000 SNV` (`1 SNV = 100,000,000` atomic units) |
| **Initial Block Subsidy** | `50 SNV` per block |
| **Halving Interval** | Every `420,000` blocks (~2 years at `150s` target block time) |
| **Difficulty Retarget** | Deterministic 512-bit integer arithmetic every `2,016` blocks (4× clamp, BIP-113 MTP, BIP-94 time-warp guard) |
| **Coinbase Maturity** | `100` blocks |
| **Premine / VC / Foundation / Tax** | **0% premine, 0% investor allocation, 0% foundation reserve, 0% mandatory protocol coinbase tax** — 100% of block rewards go directly to miners |
