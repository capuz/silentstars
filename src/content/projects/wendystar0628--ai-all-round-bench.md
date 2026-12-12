---
repo: "Wendystar0628/AI-All-Round-Bench"
name: "AI-All-Round-Bench"
description: "AI All-Round Evaluation | AI All-Round Bench: timed challenge benchmarks for AI coding agents, organized into topics. Live: AI Decathlon — 13 tasks across 10 categories (Lean proofs, competition math, CUDA/CPU optimization, game AI, 3D/web apps, nested OS), 60–100 min each, no human help. Coming: AI Aesthetics."
originalDescription: "AI全能测评 | AI All-Round Bench: timed challenge benchmarks for AI coding agents, organized into topics. Live: AI Decathlon — 13 tasks across 10 categories (Lean proofs, competition math, CUDA/CPU optimization, game AI, 3D/web apps, nested OS), 60–100 min each, no human help. Coming: AI Aesthetics."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Wendystar0628/AI-All-Round-Bench"
homepage: "https://octathlon.wendystars.com/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [83]
topics: ["agentic-coding", "ai-agents", "benchmark", "claude-code", "codex", "coding-agents", "cuda", "leaderboard", "lean4", "llm"]
stars: 408
forks: 13
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-10-24T16:40:23Z"
lastCommitAt: "2026-12-12T18:43:13Z"
status: "newborn"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 27
maintainers: ["Wendystar0628"]
openGraphImageUrl: "https://opengraph.githubassets.com/6fa8b18db41f90672fcf88833ba7ee26f8922129c9a28cfdea9f32fea8a4f199/Wendystar0628/AI-All-Round-Bench"
---

---

## Table of Contents

- [Introduction](#简介)
- [Track: AI Decathlon](#专题ai十项全能)
- [Track: AI Aesthetics](#专题ai审美全能)
- [Track: AI Model Archaeology (in preparation)](#专题ai模型考古筹备中)
- [General Test Format](#通用测试形式)
  - [Core Rules](#核心规则)
  - [How a Session Runs](#一场作答怎样进行)
  - [Failures and Resuming](#故障与续做)
  - [Fairness and Isolation](#公平与隔离)
  - [From Time's Up to Results](#从到时到成绩)
- [Where the Materials Are](#材料在哪)
- [License](#许可证)

## Introduction

- **Who is tested**: The model is tested together with its own coding agent, such as Claude Code, Codex, and each vendor's own agents. Each track's participating models, agents used, and reasoning effort are recorded in `参测.json` in the track's directory.
- **How it's tested**: Each task starts a new session and is answered independently in an isolated environment. No one answers questions; when time is up, the session is stopped, and whatever is left in the answer directory is the submission.
- **How it's scored and presented**: Each track decides. The Decathlon is scored against a scoring guide: whatever can be computed is computed by a program, and the rest is graded by AI graders.
