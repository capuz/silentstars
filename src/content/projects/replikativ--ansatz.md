---
repo: "replikativ/ansatz"
name: "ansatz"
description: "Dependently typed Clojure DSL with a Lean4 compatible kernel."
readmeQualityOk: true
url: "https://github.com/replikativ/ansatz"
homepage: "https://simm.is"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [77]
topics: ["clojure", "lean4", "theorem-proving", "verification"]
stars: 88
forks: 3
openIssues: 3
closedIssues: 11
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-04-03T04:40:10Z"
lastCommitAt: "2026-11-29T12:22:25Z"
lastReleaseAt: "2026-06-12T03:13:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 38
maintainers: ["whilo"]
openGraphImageUrl: "https://opengraph.githubassets.com/7884685a24f4f59b47ec268992024283d340102972737aab861644dd263d01c3/replikativ/ansatz"
---

# Ansatz

**Write Clojure. Prove it correct. Run as ordinary JVM code.**

Ansatz is a verified programming library for Clojure built on the [Calculus of Inductive Constructions](https://en.wikipedia.org/wiki/Calculus_of_inductive_constructions) (CIC) — the same type theory that powers [Lean 4](https://lean-lang.org/). It implements Lean 4's kernel in Java, type-checks proofs against [Mathlib](https://leanprover-community.github.io/mathlib4_docs/) (500k+ theorems, 739k declarations) and [CSLib](https://github.com/leanprover/cslib) (verified algorithms), and compiles verified functions to ordinary Clojure/JVM code.

If you already write [malli](https://github.com/metosin/malli)-instrumented Clojure, Ansatz is the gradual next step: your `m/=>` schemas become kernel type signatures, your functions become machine-checked, and they still run as ordinary Clojure.
