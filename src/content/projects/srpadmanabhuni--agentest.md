---
repo: "srpadmanabhuni/agentest"
name: "agentest"
description: "pytest for AI Agents: open-source pytest plugin that checks what AI agents actually did, from recorded traces: offline, deterministic, no LLM judge. Catches unearned \"Done\" claims, unauthorized tool calls, prompt injection, PII leaks. pip install agentest-ai"
readmeQualityOk: true
url: "https://github.com/srpadmanabhuni/agentest"
homepage: "https://srpadmanabhuni.github.io/agentest/"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["agentic-ai", "ai-agents", "mcp", "opentelemetry", "agent-testing", "prompt-injection", "a2a", "llm-evaluation", "pytest-plugin", "crewai"]
stars: 132
forks: 176
openIssues: 48
closedIssues: 470
watchers: 1
contributors: 164
recentReleases: 10
createdAt: "2026-10-23T16:40:52Z"
lastCommitAt: "2026-12-27T16:42:34Z"
lastReleaseAt: "2026-11-25T02:11:59Z"
status: "thriving"
tags: ["needs_contributors", "release_machine", "community_hub", "fork_magnet"]
healthScore: 97
undervaluedScore: 46
maintainers: ["srpadmanabhuni", "AyushX1602", "eyadarshad"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1431300415/6649c5c1-2089-4962-a1ac-dd9df28da57e"
discussionCount: 34
---

# agentest: offline, deterministic tests for what your AI agent actually did

> agentest is pytest for AI Agents: offline tests of what your agent's tool calls and traces did.

**Ruff / ESLint for AI agent traces: no API keys, no LLM judge, sub-second in CI.**

> **Note: the PyPI package is `agentest-ai`, not `agentest`.** Install it with:
>
> ```bash
> pip install agentest-ai
> ```

> **Quickstart in 3 steps** (offline, no clone, no trace file of your own: the sample ships inside the package):
>
> ```bash
> pip install agentest-ai
> agentest demo refill
> agentest demo refill --fixed
> ```
>
> Step 2 judges the bundled buggy refill sample. It prints `FAIL  T1-018` (`social#0: claims success`) and **exits 1 on purpose**, the way a CI gate would: that exit code is the caught failure, not a broken install. Step 3 judges the corrected build, which prints `PASS  T1-018` and exits 0. Full output: [Your first win in 30 seconds](#first-win).
