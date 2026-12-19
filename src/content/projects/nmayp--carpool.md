---
repo: "nmayp/carpool"
name: "carpool"
description: "trying to make LLM calls cheaper while preserving quality (especially in Claude Code) :)"
readmeQualityOk: true
url: "https://github.com/nmayp/carpool"
homepage: "https://nmayp.vercel.app/docs"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "claude-code", "claude-code-plugin", "claude-code-skill", "llm", "llm-cost", "llm-cost-optimization", "mcp", "mcp-server", "ollama"]
stars: 8
forks: 2
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 5
recentReleases: 0
createdAt: "2026-11-27T10:35:14Z"
lastCommitAt: "2026-12-19T16:48:17Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 79
undervaluedScore: 42
maintainers: ["dfifth", "nmayp", "idk-kdi00"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1474296393/20761fc6-f017-4140-88fa-17646e37879c"
discussionCount: 0
---

# Carpool

**Run `carpool code`, work in Claude Code as usual, and see your estimated savings when you exit.**

Carpool automatically shortens repetitive tool output and requests shorter cache writes for active sessions.
The report compares later tasks with **one fresh chat per task**. If you already work in one chat,
you already get that reuse.

## Video walkthrough

Select the animation for the 10-second video. It shows a simulated two-task session.

## Check your savings

Install once with [uv](https://docs.astral.sh/uv/) and Python 3.10 or later. With Claude Code signed in,
run Carpool from your project folder.

```sh
uv tool install git+https://github.com/nmayp/carpool.git
carpool code
```

The report appears automatically when you exit. To check your latest chat again, run `carpool savings --latest`.

The offline demo uses a synthetic session and needs no Claude Code account.

```sh
carpool savings --demo
```
