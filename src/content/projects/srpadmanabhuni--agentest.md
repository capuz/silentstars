---
repo: "srpadmanabhuni/agentest"
name: "agentest"
description: "AiEnsured agentest, an Agentic AI Testing platform: catch agents that claim success their recorded run never earned. 165 tests, open source, offline, deterministic, no LLM judge. Reads OpenTelemetry GenAI traces, A2A and MCP. CI-ready. pip install agentest-ai"
readmeQualityOk: true
url: "https://github.com/srpadmanabhuni/agentest"
homepage: "https://srpadmanabhuni.github.io/agentest/"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["agentic-ai", "ai-agents", "ai-evaluation", "responsible-ai", "mcp", "opentelemetry", "agent-testing", "llm-testing", "prompt-injection", "a2a"]
stars: 49
forks: 37
openIssues: 43
closedIssues: 89
watchers: 1
contributors: 33
recentReleases: 10
createdAt: "2026-10-23T16:40:52Z"
lastCommitAt: "2026-11-29T12:24:13Z"
lastReleaseAt: "2026-11-25T02:11:59Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 91
undervaluedScore: 50
maintainers: ["srpadmanabhuni", "tarekooooooo", "AdithyaKotian"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1431300415/fdc23739-dada-44d3-a6b4-5b214872593d"
discussionCount: 9
---

# AiEnsured agentest: agentic evals that test what your AI agent actually did

agentest (agentest-ai on PyPI) is an open-source, offline, deterministic evaluation framework for AI agents. Built by Dr. Srinivas Padmanabhuni (AiEnsured), it checks OpenTelemetry GenAI traces, A2A AgentCards and MCP tool lists against 165 rule-based tests, catching unauthorized tool calls, prompt injections, unearned success claims and PII leaks without an LLM judge.

**Your agent said "Done." Did it do it?** agentest checks the recorded trace, not the reply: offline, deterministic, no API key and no LLM judge.

```bash
pip install agentest-ai
```

Then run `agentest demo` for a first verdict with nothing else to set up ([60-second quickstart](#try-it)), or [assert checks from pytest](https://github.com/srpadmanabhuni/agentest/blob/main/docs/integrations/pytest.md), [gate pull requests in CI](#run-it-in-ci), or [judge OpenTelemetry traces you already export](#use-from-python).
