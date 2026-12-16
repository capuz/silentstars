---
repo: "tmlr-group/RePO"
name: "RePO"
description: "[ICLR 2026] \"Reference-guided Policy Optimization for Molecular Optimization via LLM Reasoning\""
readmeQualityOk: true
url: "https://github.com/tmlr-group/RePO"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 13
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-02T06:49:38Z"
lastCommitAt: "2026-12-16T02:07:58Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 23
maintainers: ["AndrewZhou924"]
openGraphImageUrl: "https://opengraph.githubassets.com/682a84b5f73b8ba867a5683a34c23fea2f398a4f027f1ca0e9bace21d516e433/tmlr-group/RePO"
---

# RePO: Reference-guided Policy Optimization for Molecular Optimization via LLM Reasoning

## Introduction

Large language models (LLMs) show great promise for instruction-based molecular optimization, but existing training recipes fall short: supervised fine-tuning (SFT) on reference molecules collapses intermediate reasoning by forcing the model to reproduce single answers, while reinforcement learning with verifiable rewards (RLVR) suffers from sparse feedback under similarity constraints because the model lacks effective exploration. Together, these limitations slow learning and cap optimization performance.
