---
repo: "Verified-zkEVM/VCVio"
name: "VCVio"
description: "A Lean library for machine-checked cryptographic proofs."
readmeQualityOk: true
url: "https://github.com/Verified-zkEVM/VCVio"
language: "Lean"
languages: ["Lean"]
languagePcts: [98]
topics: ["cryptography", "formal-verification", "lean4", "post-quantum-cryptography", "program-logic", "proof-assistant", "game-hopping"]
stars: 183
forks: 64
openIssues: 26
closedIssues: 132
watchers: 2
contributors: 45
recentReleases: 0
createdAt: "2024-03-11T06:10:46Z"
lastCommitAt: "2026-12-01T22:26:37Z"
lastReleaseAt: "2026-02-22T03:54:02Z"
status: "thriving"
tags: []
healthScore: 95
undervaluedScore: 43
maintainers: ["dtumad", "quangvdao", "XC0R"]
openGraphImageUrl: "https://opengraph.githubassets.com/ccf65eae10fe7ff643365cc6864257015ae4662fe400c826adaa061d3785e949/Verified-zkEVM/VCVio"
---

# Machine-Checked Cryptographic Proofs in Lean

VCVio is a Lean library for machine-checked proofs about cryptographic games, primitives,
protocols, and implementations. The core framework provides:

* A monadic syntax for representing computations with oracle access (`OracleComp`), with probabilistic computations (`ProbComp`) as a special case of having uniform selection oracles.
* A measure-valued denotational semantics (`evalDist` / `𝒟[…]`) for probabilistic computations,
  with event probabilities `Pr{let x ← comp}[p x]`, equality in distribution `mx =ᵈ my`, and total
  variation distance.
* An operational semantics (`simulateQ`) for implementing/simulating the behavior of a computation's oracles, including implementations of random oracles, query logging, reductions, etc.
* A program logic with relational (pRHL-style) and unary (Hoare-style) proof modes, with interactive tactics for stepping through game-based proofs.

It also provides definitions for cryptographic primitives such as symmetric/asymmetric encryption,
signatures, $\Sigma$-protocols, and transforms like Fiat-Shamir and Fischlin.
