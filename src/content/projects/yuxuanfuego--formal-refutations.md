---
repo: "yuxuanfuego/formal-refutations"
name: "formal-refutations"
description: "Dual-track Lean 4 formal paper verification, counterexample falsification, and kernel compliance auditing"
readmeQualityOk: true
url: "https://github.com/yuxuanfuego/formal-refutations"
language: "Lean"
languages: ["Lean", "Python"]
languagePcts: [50, 45]
topics: ["ai-for-math", "counterexample", "formal-verification", "lean4", "mathlib", "theorem-proving", "formal-conjectures", "formal-papers"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-16T03:43:54Z"
lastCommitAt: "2026-12-20T14:43:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["yuxuanfuego"]
openGraphImageUrl: "https://opengraph.githubassets.com/68528a4c0a928ace11d83bbba820555af72f730720e6e7b06b3dbdebea25035b/yuxuanfuego/formal-refutations"
---

# 🧮 formal-refutations

**Dual-track Lean 4 formal paper verification, counterexample falsification, and compliance auditing.**

**[🇬🇧 English](https://github.com/yuxuanfuego/formal-refutations/blob/HEAD/README.md) | [🇨🇳 简体中文](https://github.com/yuxuanfuego/formal-refutations/blob/HEAD/README_ZH.md)**

`formal-refutations` verifies research mathematics in pure **Lean 4 + Mathlib** with zero external helper libraries. Formalizing contemporary papers often relies on **unverified upstream premises, open conjectures, or inherited notational conventions** that compile conditionally (`H → B`) without testing the boundary of `H` itself. Our dual-track engine complements formal proving by tracing those upstream assumptions, searching for concrete finite witnesses, and certifying them in the Lean 4 kernel — **surfacing subtle premises and edge cases that warrant human mathematical review, rather than treating automated Lean compilation alone as a final verdict.**
