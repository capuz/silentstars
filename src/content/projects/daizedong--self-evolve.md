---
repo: "DaizeDong/self-evolve"
name: "self-evolve"
description: "Methodology and deterministic evaluation tools for iterative improvement of skills, repositories and agent workflows, with independent review and regression checks."
readmeQualityOk: true
url: "https://github.com/DaizeDong/self-evolve"
homepage: "https://daizedong.github.io/projects/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agent", "agent-evolution", "ai", "ai-agent", "ai-safety", "autonomous-agents", "claude", "claude-code", "claude-plugin", "claude-skill"]
stars: 27
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-23T17:04:37Z"
lastCommitAt: "2026-12-03T02:04:49Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 76
undervaluedScore: 39
maintainers: ["DaizeDong", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d97c87ae62cf67aa7aa3f57b991ffb8b1e118b3a3bfd424fd14e05d997e4b0ca/DaizeDong/self-evolve"
---

# self-evolve

**English** | [简体中文](https://github.com/DaizeDong/self-evolve/blob/HEAD/README_CN.md)

Improve an existing skill or repository through isolated proposals, reproducible evaluation and
evidence-based acceptance.

## What It Is

self-evolve is a Claude Code skill and a deterministic harness. It freezes an evaluation contract,
patches a candidate in a Git worktree, measures parent and candidate the same way, and lets code
accept, reject or queue review. Models propose; they never grade their own change. Evidence is
executed tests (A), independently verified facts (B) or supplied measurements (C).

It is not a test generator, a merge or publish bot, or an operating-system sandbox. ACCEPT archives
a candidate; merging it is a separate, authorized action. The workflow and its invariants are in
[SKILL.md](https://github.com/DaizeDong/self-evolve/blob/HEAD/skills/self-evolve/SKILL.md).

## Install

```text
/plugin install github:DaizeDong/self-evolve
```

For a source checkout, with the local fleet-guards checkout named by `git config fleet.guards`:
