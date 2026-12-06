---
repo: "arkheiaai/agent-token-audit"
name: "agent-token-audit"
description: "Zero-dependency read-only script to audit Claude Code & Codex token burn, latency, and context bloat"
readmeQualityOk: true
url: "https://github.com/arkheiaai/agent-token-audit"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-01T16:49:07Z"
lastCommitAt: "2026-12-06T12:26:40Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 11
maintainers: ["arkheiaai"]
openGraphImageUrl: "https://opengraph.githubassets.com/27ac8e30d2cf1b88f078452ec61a0c05d72f4c2bddf50f11b6cad29dfde027a6/arkheiaai/agent-token-audit"
---

# agent-token-audit

A tiny, zero-dependency, read-only Python script to audit where your **Claude Code** and **Codex** weekly token quotas are actually going.

## Why I built this

I run 20x subscriptions on both Claude Code and Codex (plus local open-weight models) and started hitting my weekly cap in **about a single day**. Before blaming silent rate-limit nerfs, I audited my local `~/.claude` and `~/.codex` session logs over a 7-day window.

I guessed I was burning 2–3 billion tokens/week. The actual number on one laptop alone was **12.7 billion tokens in 7 days**:

- **Codex:** 8.97B tokens across 46,377 turns (**193k avg tokens/turn**)
- **Claude Code:** 3.73B tokens across 13,813 turns (**270k avg tokens/turn**)

Almost none of it was "thinking harder." It was **four silent context multipliers** I had accidentally built into my own workflow:
