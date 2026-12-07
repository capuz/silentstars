---
repo: "zama-ai/zhc"
name: "zhc"
description: "Compiler infrastructure for FHE integer programs targeting the HPU platform"
readmeQualityOk: true
url: "https://github.com/zama-ai/zhc"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 12
recentReleases: 3
createdAt: "2025-10-10T07:42:24Z"
lastCommitAt: "2026-12-07T10:56:42Z"
lastReleaseAt: "2026-11-06T14:10:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 84
maintainers: ["aPere3", "Bapt-Roux", "JJ-hw"]
openGraphImageUrl: "https://opengraph.githubassets.com/2817302d193f798380f52dfcf7193a252e8b96bd9e4f4a1d4be60027baa1cb79/zama-ai/zhc"
---

╭─────╮   ┬ ╭───╮
   ╱  │   │ │    
  ╱   ╰───╮ │    
 ╱    │   │ │    
╰───╯ ┴   ╰─────╯

# What is ZHC?

ZHC is an open-source compiler toolchain for [FHE](https://en.wikipedia.org/wiki/Homomorphic_encryption) computation: it turns integer circuits into optimized instruction streams for hardware that computes directly on encrypted data. From arithmetic to silicon, ZHC optimizes FHE programs operating above the cryptography level, and ensures high performance is reached on every target. 

Built on a custom dialect-generic SSA-IR, it relies on a central `IopLang` dialect to simplify the most demanding tasks in compiler development: adding frontends, writing hardware-agnostic optimizations, and developing target-specific backend:
