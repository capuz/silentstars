---
repo: "smallnest/goal-workflow"
name: "goal-workflow"
description: "AI-driven development workflow with /prd, /goal, /review-it and /ship-it skills"
readmeQualityOk: true
url: "https://github.com/smallnest/goal-workflow"
homepage: "https://goal.rpcx.io"
language: "HTML"
languages: ["HTML"]
languagePcts: [82]
topics: ["claude-code", "codex", "development", "skills", "software-engineering", "workflow"]
stars: 314
forks: 47
openIssues: 2
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-05-16T07:25:20Z"
lastCommitAt: "2026-12-16T02:13:37Z"
status: "thriving"
tags: []
healthScore: 69
undervaluedScore: 13
maintainers: ["smallnest"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2afa657f80c52d06365a416b00a0f0a7c873f56e6316eef8c3f511c55b44683/smallnest/goal-workflow"
---

# goal-workflow

English | [简体中文](https://github.com/smallnest/goal-workflow/blob/HEAD/README_CN.md)

An AI-driven development workflow — from PRD to shipped code, all within Claude Code.

```
/prd  →  /prd-to-spec (optional)  →  /to-issues  →  /loop-it (→ /goal → /review-it → /walkthrough → /ship-it)×N
```

## Installation

```bash
npx skills add smallnest/goal-workflow
```

## Skills

| Command | Description |
|---------|-------------|
| `/prd` | Generate PRD (requirements document) |
| `/prd-to-spec` | Transform PRD into technical SPEC (optional) |
| `/to-design` | Generate a design proposal from a PRD (Go-proposal style) |
| `/to-issues` | Decompose PRD/SPEC into Issues and create tickets |
| `/loop-it` | Batch-implement all open Issues with checkpoint/resume |
| `/graph` | Turn a task/PRD into a dependency graph and implement nodes in parallel |
| `/goal` | Implement an Issue end-to-end (Claude Code built-in) |
| `/review-it` | Automated code review with two-axis (Standards vs Spec), adversarial proof-by-run, and author assessment modes |
| `/understand` | Turn fresh (AI-generated) changes into an interactive review webpage |
