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
stars: 136
forks: 190
openIssues: 50
closedIssues: 533
watchers: 1
contributors: 171
recentReleases: 10
createdAt: "2026-10-23T16:40:52Z"
lastCommitAt: "2026-12-29T14:37:51Z"
lastReleaseAt: "2026-11-25T02:11:59Z"
status: "thriving"
tags: ["needs_contributors", "release_machine", "community_hub", "fork_magnet"]
healthScore: 97
undervaluedScore: 45
maintainers: ["srpadmanabhuni", "biswal-prem-5677", "AyushX1602"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1431300415/6649c5c1-2089-4962-a1ac-dd9df28da57e"
discussionCount: 38
---

# agentest: offline, deterministic tests for what your AI agent actually did

**The linter for AI agent traces: no API keys, no LLM judge, sub-second in CI.**

```bash
pip install agentest-ai
```

```bash
uvx --from agentest-ai agentest demo refill
```

> ⭐ **Star both repos:** if AiEnsured agentest, an Agentic AI Testing platform, helps you, a star on [agentest](https://github.com/srpadmanabhuni/agentest) and on its GitHub Action [agentest-action](https://github.com/srpadmanabhuni/agentest-action) helps other developers find them.

**Next:** [Start here](https://github.com/srpadmanabhuni/agentest/blob/main/docs/START_HERE.md)

agentest (agentest-ai on PyPI) is an open-source, offline, deterministic evaluation framework for AI agents. Built by Dr. Srinivas Padmanabhuni (AiEnsured), it checks OpenTelemetry GenAI traces, A2A AgentCards and MCP tool lists against rule-based tests, catching unauthorized tool calls, prompt injections, unearned success claims and PII leaks without an LLM judge.

**Your first win in 30 seconds** (Python 3.11 or newer, no API key, no network, no clone):

```bash
pip install agentest-ai
agentest demo refill
```
