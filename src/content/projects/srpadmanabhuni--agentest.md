---
repo: "srpadmanabhuni/agentest"
name: "agentest"
description: "Open-source pytest plugin that checks what AI agents actually did, from recorded traces: offline, deterministic, no LLM judge. Catches unearned \"Done\" claims, unauthorized tool calls, prompt injection, PII leaks. pip install agentest-ai"
readmeQualityOk: true
url: "https://github.com/srpadmanabhuni/agentest"
homepage: "https://srpadmanabhuni.github.io/agentest/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["agentic-ai", "ai-agents", "ai-evaluation", "responsible-ai", "mcp", "opentelemetry", "agent-testing", "llm-testing", "prompt-injection", "a2a"]
stars: 85
forks: 99
openIssues: 37
closedIssues: 233
watchers: 1
contributors: 85
recentReleases: 10
createdAt: "2026-10-23T16:40:52Z"
lastCommitAt: "2026-12-16T02:12:44Z"
lastReleaseAt: "2026-11-25T02:11:59Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "community_hub", "fork_magnet"]
healthScore: 96
undervaluedScore: 49
maintainers: ["srpadmanabhuni", "flaviomartil", "tondad80-dev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1431300415/6649c5c1-2089-4962-a1ac-dd9df28da57e"
discussionCount: 25
---

# agentest: offline, deterministic tests for what your AI agent actually did [](https://arxiv.org/abs/2612.11767)

agentest (agentest-ai on PyPI) is an open-source, offline, deterministic evaluation framework for AI agents. Built by Dr. Srinivas Padmanabhuni (AiEnsured), it checks OpenTelemetry GenAI traces, A2A AgentCards and MCP tool lists against rule-based tests, catching unauthorized tool calls, prompt injections, unearned success claims and PII leaks without an LLM judge.

**Test what your agent did, not what it said.** agentest is an open-source (Apache-2.0) pytest plugin that checks what AI agents actually did, from their recorded traces, offline and deterministically, with no LLM as a judge. It runs rule-based tests on the trace of a tool-using agent: unearned success claims, unauthorized tool calls, prompt injection and personal-data leaks. Open source, agentest, built by [AiEnsured](https://www.aiensured.com/). Home page: [aiensured.com/agentic-ai](https://www.aiensured.com/agentic-ai/).

```bash
pip install agentest-ai
```

**Your first win in 60 seconds** (Python 3.11 or newer, no API key, no clone). Run one check on the bundled sample trace of shopping agent `a22`:
