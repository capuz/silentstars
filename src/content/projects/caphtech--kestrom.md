---
repo: "CAPHTECH/kestrom"
name: "kestrom"
description: "Edit a language model inside a range, and let anyone check, byte for byte, what changed and what did not."
readmeQualityOk: true
url: "https://github.com/CAPHTECH/kestrom"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 15
forks: 1
openIssues: 4
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-12T03:04:52Z"
lastCommitAt: "2026-11-28T12:11:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 86
undervaluedScore: 38
maintainers: ["rizumita"]
openGraphImageUrl: "https://opengraph.githubassets.com/3107e6b7c18c66cb98cc620a02a2707361d1e93fabde37754e24d08905842971/CAPHTECH/kestrom"
---

# Kestrom

**Edit a language model inside a range, and let anyone check, byte for byte, what changed and what did not.**

Fine-tuning, LoRA, merging and quantization can move the output at any position. After such an edit, the only way to know that
"nothing else changed" is to evaluate everything again, and even then you only know it for the prompts you tried. In our runs on
Qwen3.5-9B and Qwen3-8B, a 4-bit quantization and a public fine-tuned derivative each left **0 of 150** greedy answers the same as
the original's.

Kestrom takes the other side. Each edit comes with a **range** that is read from the weights or from the decoding, not from what
the editor claims, and a report that anyone can rebuild on their own machine and compare with `cmp`.
