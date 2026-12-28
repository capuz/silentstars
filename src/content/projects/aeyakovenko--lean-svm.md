---
repo: "aeyakovenko/lean-svm"
name: "lean-svm"
description: "Native Lean 4 to Solana sBPF optimizing compiler toolchain"
readmeQualityOk: true
url: "https://github.com/aeyakovenko/lean-svm"
language: "Lean"
languages: ["Lean"]
languagePcts: [98]
stars: 92
forks: 32
openIssues: 48
closedIssues: 152
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-11-25T14:31:04Z"
lastCommitAt: "2026-12-28T16:16:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 82
undervaluedScore: 33
maintainers: ["aeyakovenko"]
openGraphImageUrl: "https://opengraph.githubassets.com/38533c88cd2e4c6dbedde1c57af3d97baf0ae1e7f6e54f6313faaf91cd674dcb/aeyakovenko/lean-svm"
---

# `lean-svm` — Native Lean 4 → Solana sBPF v3 Optimizing Compiler Toolchain

> **⚠️ Educational & Research Purposes Only — Not Audited for Production Use**
>
> This software, compiler toolchain, formal proofs, and example programs are provided **strictly for educational and research purposes**. They have **not** undergone an independent third-party security audit and are **not** intended for production deployment or custody of real user funds. Formal proofs cover only the explicitly stated models and properties and do not guarantee the absence of bugs in unmodeled runtime boundaries, compiler passes, or downstream integrations. Use at your own risk — provided **"AS IS"** without warranty of any kind under the [Apache License 2.0](https://github.com/aeyakovenko/lean-svm/blob/HEAD/LICENSE).

`lean-svm` is a **native, zero-dependency Lean 4 to Solana SVM (sBPF) compiler toolchain** that compiles formally verified Lean 4 programs **directly from Lean's monomorphic LCNF IR into minimal Solana sBPF ELF64 (`.so`) bytecode** — with **zero heap allocations**, **no C runtime**, **no LLVM**, and **no external Lean dependencies**.
