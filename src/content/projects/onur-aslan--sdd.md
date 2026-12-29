---
repo: "onur-aslan/sdd"
name: "sdd"
description: "Spec-driven development (SDD) workflows and AI coding agent skills for Claude Code, Codex, Cursor, and OpenCode. Plan, implement, review, and verify features and bug fixes."
readmeQualityOk: true
url: "https://github.com/onur-aslan/sdd"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["ai-agents", "claude", "sdd", "skills", "software-engineering", "spec-driven-development"]
stars: 17
forks: 0
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 2
recentReleases: 3
createdAt: "2026-07-22T08:05:35Z"
lastCommitAt: "2026-12-29T13:38:29Z"
lastReleaseAt: "2026-10-13T15:12:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 35
maintainers: ["onur-aslan"]
openGraphImageUrl: "https://opengraph.githubassets.com/49ac85c1631a9b619e4c04184b16f48d1057ae9c0794335e3ff1e77c19403e7b/onur-aslan/sdd"
discussionCount: 0
---

# SDD Plugin Suite

**Your coding agent asks until the spec is right — then builds it, reviews it, and verifies it.**

Spec-Driven Development skills for Claude Code, Codex, Cursor, and OpenCode, with zero runtime
dependencies. A vague request becomes a reviewable `spec.md`, the spec becomes a working
implementation, and the implementation is checked against the acceptance criteria instead of a chat
transcript.

**[Quick start](#quick-start)** · **[What it does](#what-it-does)** · **[Worked example](#worked-example)** ·
**[Installation](#installation)** · **[Skills reference](#sdd-plugin)** · **[FAQ](#faq)**

---

## See it in action

A real coding-agent session — `deep-spec` turning an idea into a reviewable spec and a working
landing page — recorded in the terminal and replayed at 3× speed.

---

## Quick start

**Prerequisites:** Node.js with `npx` for the npm installer, and Git.

```bash
# 1. Install the skills into your agent (Claude Code, Codex, Cursor, OpenCode)
npx @onuraslan/sdd@latest install latest
```

Then, inside your agent:
