---
repo: "the-vibey-project/vibey"
name: "vibey"
description: "Free, censorship-free open-source orchestrator and Claude Code / Codex killer: writes code like a principal software engineer with no slop, autonomous AGI with superintelligence coming soon."
readmeQualityOk: true
url: "https://github.com/the-vibey-project/vibey"
homepage: "https://the-vibey-project.github.io/vibey/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["autonomous-agents", "claude-code", "cli", "postgresql", "ai-agents", "llm", "agent-orchestration", "audit-log", "autonomous-software-delivery", "coding-agents"]
stars: 5
forks: 3
openIssues: 518
closedIssues: 442
watchers: 1
contributors: 9
recentReleases: 2
createdAt: "2026-08-14T21:25:22Z"
lastCommitAt: "2026-12-22T20:10:44Z"
lastReleaseAt: "2026-11-15T02:18:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 65
maintainers: ["adammatthewsteinberger"]
openGraphImageUrl: "https://opengraph.githubassets.com/3848bd0c5532756120e3d6450acd6cdb1a912ca5bf4f2a71263e7df3fec1154b/the-vibey-project/vibey"
discussionCount: 0
---

# AI coding agents stall without a person. vibey keeps them going

AI coding agents can write the code. Getting it delivered still takes a person:
re-prompting an agent that lost the thread, re-explaining everything after a crash,
restarting the run when one vendor's credits give out at 2 a.m.

**vibey is a free, open-source orchestrator for AI coding agents**: a program that runs a team
of them for you, the way a project manager runs a team. It interviews you until the
specification (the written description of what to build) is precise, builds unattended on agents that run on your own machine first and on
paid ones only if you allow them, stops only for the decisions that are yours, and writes every
step to a ledger (a log) in PostgreSQL (a database) that can only be added to, so a crashed or out-of-credit agent's
work is picked up again rather than lost.
