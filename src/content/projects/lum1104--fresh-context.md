---
repo: "Lum1104/fresh-context"
name: "fresh-context"
description: "Give coding agents a fresh context to rethink assumptions, verify their work, and improve the solution. Work with Claude Code, GitHub Copilot CLI, and OpenAI Codex CLI"
readmeQualityOk: true
url: "https://github.com/Lum1104/fresh-context"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["claude-code", "codex", "coding-agent", "context-engineering", "github-copilot", "loop-engineering", "skills"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-11T10:03:41Z"
lastCommitAt: "2026-12-18T15:04:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 79
undervaluedScore: 20
maintainers: ["Lum1104"]
openGraphImageUrl: "https://opengraph.githubassets.com/83ffb9086a0b9f6977fbaf78782909089299649b1b587c87b9cae5ed7b7dcf0f/Lum1104/fresh-context"
fundingLinks: ["GITHUB:https://github.com/Lum1104"]
---

# Fresh Context

English | [中文](https://github.com/Lum1104/fresh-context/blob/HEAD/README_zh.md)

> Give coding agents a fresh context to rethink assumptions, verify their work, and improve the solution.
>
> After the first pass finishes, Fresh Context automatically starts a clean session with the original request and the existing workspace. The agent develops its own understanding, checks the earlier results, and can revise or replace the approach.

Supports **Claude Code** (`claude`), **GitHub Copilot CLI** (`copilot`), and **OpenAI Codex CLI** (`codex`).

On [**FAIBench**](https://arxiv.org/abs/2609.10226), resetting context for an independent second pass improved overall scores by **+3.37** and pushed an SSD kernel optimization task from `377.5x` to **`2587x`** speedup (**+15.73** points) — [see Results](#results).

---

## Why a Fresh Context

During multi-step tasks, coding agents often keep patching around an early flawed judgment, or abandon a promising direction after a single noisy failure. Built-in context compaction (`compact`) does not fix this: mistaken conclusions survive inside the summary and continue steering later edits.
