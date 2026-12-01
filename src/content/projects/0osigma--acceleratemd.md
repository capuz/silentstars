---
repo: "0oSigma/AccelerateMD"
name: "AccelerateMD"
description: "Benchmarking coding agents on molecular dynamics CUDA optimization"
readmeQualityOk: true
url: "https://github.com/0oSigma/AccelerateMD"
homepage: "https://0osigma.github.io/AccelerateMD/"
language: "HTML"
languages: ["HTML"]
languagePcts: [89]
stars: 9
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-26T16:50:51Z"
lastCommitAt: "2026-12-01T12:02:48Z"
status: "thriving"
tags: []
healthScore: 79
undervaluedScore: 18
maintainers: ["0oSigma"]
openGraphImageUrl: "https://opengraph.githubassets.com/c32b97050bc55e40f39794ca948ca3c7da8e0619f27a0c584fc3b13ae77f8822/0oSigma/AccelerateMD"
---

AccelerateMD compares eight models on the task of optimizing molecular dynamics in OpenMM 8.4.0. The original runs gave each agent eight hours on a single NVIDIA GeForce RTX 5090 in a Docker sandbox. Gemini 4 Neon reached a 2.73× overall speedup over stock OpenMM at eight hours and 2.99× at 20 hours across six test systems.

What we can evaluate is what we can optimize. This benchmark gives us a well-defined starting point for exploring how agents could accelerate scientific computing and shorten research iteration cycles. It also lets us investigate where recursive self-improvement (RSI) might be useful in scientific computing.

## News

- <img src="https://img.shields.io/badge/UPDATE-0891B2?style=flat-square" alt="UPDATE" height="18"> **Dec 1, 2026** · **Gemini 4 Neon** joins the leaderboard, bringing the total to eight models. It ranks first among the 8-hour runs with a **2.73×** speedup over stock OpenMM, ahead of **Claude Opus 5.5 (2.08×)**. After extending optimization to 20 hours on a single NVIDIA GeForce RTX 5090, Gemini 4 Neon reached **2.99×**, essentially matching the **3.00×** timing reference from NVIDIA’s expert-tuned cuPotential build without Prolate.
