---
repo: "HuggingMath/theorem-os-harness"
name: "theorem-os-harness"
description: "Open-source human-in-the-loop Lean 4 research workbench & modular agent runtime (M1–M5) with zero-trust kernel verification — from WestlakeNLP."
readmeQualityOk: true
url: "https://github.com/HuggingMath/theorem-os-harness"
homepage: "https://theoremos.top/en/"
language: "Lean"
languages: ["Lean", "TypeScript", "JavaScript"]
languagePcts: [55, 24, 20]
topics: ["ai-agents", "ai-for-math", "formal-verification", "lean4", "mathlib", "theorem-proving", "westlakenlp", "human-ai-collaboration", "llm-agents", "neuro-symbolic"]
stars: 7
forks: 4
openIssues: 2
closedIssues: 1
watchers: 0
contributors: 8
recentReleases: 2
createdAt: "2026-10-08T09:03:59Z"
lastCommitAt: "2026-12-26T18:19:14Z"
lastReleaseAt: "2026-12-04T07:04:43Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 86
undervaluedScore: 61
maintainers: ["LikC1606", "o06660o"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1410035547/cd1ea006-a308-415e-8c50-7d0fd9102460"
discussionCount: 4
postedAt: "2026-11-30T15:29:55.221Z"
---

Built by <a href="https://westlakenlp.com/"><strong>WestlakeNLP</strong></a> (Natural Language Processing Lab, <a href="https://en.westlake.edu.cn/">Westlake University</a>)
    English · <a href="./README.zh-CN.md" lang="zh-CN">简体中文</a>

TheoremOS Harness runs proof searches from a Lean file, natural language or TeX. Each run keeps the original statement, a separate Git worktree, candidate proofs and Lean diagnostics. The host checks the selected proof against every original goal before reporting a pass. [How acceptance works](https://github.com/HuggingMath/theorem-os-harness/blob/HEAD/src/solver/evaluation.ts)

This repository contains the TypeScript CLI, solver, verifier and web backend. The browser client, website and public archive are maintained in [HuggingMath/TheoremOS](https://github.com/HuggingMath/TheoremOS). The file `frontend-revision` pins the client used for builds.

[Watch the one-minute demo](https://github.com/user-attachments/assets/57562769-aa15-474c-87ff-73265f097ec8) · [Run the workbench locally](https://github.com/HuggingMath/theorem-os-harness/blob/HEAD/docs/web-workbench.md)
