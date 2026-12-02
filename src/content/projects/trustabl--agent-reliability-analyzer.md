---
repo: "trustabl/agent-reliability-analyzer"
name: "agent-reliability-analyzer"
description: "Agent Reliability Analyzer: deterministic scanner that finds and fixes AI agent reliability failures"
readmeQualityOk: true
url: "https://github.com/trustabl/agent-reliability-analyzer"
homepage: "https://www.trustabl.ai/products/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["agents", "adk", "ag2", "ai", "anthropic", "autogen", "claude", "crewai", "cursor", "langchain"]
stars: 94
forks: 78
openIssues: 1
closedIssues: 0
watchers: 8
contributors: 20
recentReleases: 1
createdAt: "2026-05-22T03:55:29Z"
lastCommitAt: "2026-12-01T23:54:11Z"
lastReleaseAt: "2026-09-03T05:37:40Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 79
undervaluedScore: 35
maintainers: ["ivanpaghubasan", "sairenchristianbuerano", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/46143afe655eae51f3e97e38f10d9cb035af2440b2cccf0580ac9b094ab80ce5/trustabl/agent-reliability-analyzer"
---

# Agent Reliability Analyzer — find and fix AI agent reliability gaps

**Agent Reliability Analyzer** is Trustabl's open-source, deterministic scanner that finds and fixes agent reliability failures in AI agent code before it reaches production. Find what will make your AI agent fail — then fix it with one command.

Deterministic static analysis for agent code, across nine SDKs and seven languages.
It runs entirely on your machine: no cloud scanner, no account, no code upload, no LLM.

Agent reliability coverage as of Nov 2026: 450+ rules · 9 SDKs · 7 languages · 6 scopes

Found this useful? A ⭐ helps it get discovered.

---

    Every one of these runs the same deterministic scan on your own machine.<br>
    See <a href="docs/integrations.md">ecosystem integrations</a> for which agent SDKs are covered.

---

Trustabl scans an agent repository for the gaps that break agents in production:
tool descriptions too vague for a model to know when to use them, missing retry
and timeout handling, untyped parameters, absent guardrails, and tool grants that
exceed what the agent claims to do. Then it applies the fix directly to your
source.
