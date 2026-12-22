---
repo: "T-Crypt/halocline"
name: "halocline"
description: "Sparse + Dense. Qwen4 family on one RTX 4090 (sm_89 only)"
readmeQualityOk: true
url: "https://github.com/T-Crypt/halocline"
homepage: "https://t-crypt.github.io/halocline/"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [54, 23]
topics: ["cuda", "llm-inference", "moe", "qwen", "rtx-4090", "sm89"]
stars: 64
forks: 7
openIssues: 10
closedIssues: 15
watchers: 0
contributors: 5
recentReleases: 4
createdAt: "2026-11-16T21:26:10Z"
lastCommitAt: "2026-12-22T20:24:25Z"
lastReleaseAt: "2026-12-20T18:19:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 89
undervaluedScore: 40
maintainers: ["T-Crypt", "Bacongineer", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1460588972/8f08ff4a-3265-4244-a240-bdc5f36b61e1"
fundingLinks: ["GITHUB:https://github.com/T-Crypt", "KO_FI:https://ko-fi.com/tcrypt"]
---

An inference engine for large Qwen models on one NVIDIA Ada GPU, the RTX 4090 with 24 GB.
  It runs sparse and dense models and records the measured cost of every compression step.

## What it is

Halocline is an inference engine for one GPU and one model family: NVIDIA's Ada generation (compute capability 8.9)
and the Qwen4 family. It runs on an RTX 4090 with 24 GB of VRAM.

The engine has two paths. The sparse path runs mixture-of-experts models. Each token uses a small set of experts, and
the experts that do not fit on the card stay in page-locked RAM (RAM the GPU can read directly). The dense path keeps
every layer on the card.

Three models run on `main`:
