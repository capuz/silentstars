---
repo: "aiueo52/hyperburst-rtxpro6000"
name: "hyperburst-rtxpro6000"
description: "Qwen3.8-Flash-Next: fast single-stream decode on one RTX PRO 6000 Blackwell Max-Q — method, results, SGLang patches, benchmarks, and a guide to train your own MTP head"
readmeQualityOk: true
url: "https://github.com/aiueo52/hyperburst-rtxpro6000"
language: "Python"
languages: ["Python"]
languagePcts: [90]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-09-28T04:59:36Z"
lastCommitAt: "2026-11-30T12:34:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 76
undervaluedScore: 34
maintainers: ["aiueo52"]
openGraphImageUrl: "https://opengraph.githubassets.com/b16bd6e488e4fbfd4977fbdced8d1993ed12e19f37d09246e3cc88e22bfe120c/aiueo52/hyperburst-rtxpro6000"
---

# Qwen3.8-Flash-Next: fast single-stream decode on one RTX PRO 6000 Blackwell Max-Q

[日本語版 README](https://github.com/aiueo52/hyperburst-rtxpro6000/blob/HEAD/README.ja.md)

This repository documents how we made **Qwen3.8-Flash-Next** (NVFP4 checkpoint) decode fast on
**one NVIDIA RTX PRO 6000 Blackwell Max-Q (96 GB, 300–325 W)**, and what did *not* work along the way.
It holds the patch series, the FlashInfer patches, the launch scripts, the benchmark harness,
stripped result files and the engineering notes.

The current release is on the fork's `flash-next-fast` branch (the 2026-10-27 update). It adds support
for four concurrent requests with long context while retaining the single-request optimizations.
