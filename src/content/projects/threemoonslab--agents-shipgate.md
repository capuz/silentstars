---
repo: "ThreeMoonsLab/agents-shipgate"
name: "agents-shipgate"
description: "The deterministic merge gate for AI-generated agent capability changes — a local-first, static Tool-Use Readiness review for MCP, OpenAPI, and SDK tool surfaces. Open-source CLI + GitHub Action."
readmeQualityOk: true
url: "https://github.com/ThreeMoonsLab/agents-shipgate"
homepage: "https://threemoonslab.com/agents-shipgate/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "ci-cd", "github-actions", "mcp", "openapi", "static-analysis", "agent-governance", "google-adk", "openai-agents-sdk", "release-readiness"]
stars: 87
forks: 7
openIssues: 91
closedIssues: 348
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-04-25T04:42:24Z"
lastCommitAt: "2026-12-07T10:23:43Z"
lastReleaseAt: "2026-06-09T23:52:59Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 94
undervaluedScore: 37
maintainers: ["pengfei-threemoonslab", "Subodh-17", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1220594946/8a567834-d2f7-41a4-9eba-7ac57758c1c6"
discussionCount: 2
---

# Agents Shipgate

**Your coding agent changed what your AI agent can do — Agents Shipgate shows you what changed before it merges.**

**The deterministic merge gate for AI-generated agent capability changes.**

Local-first and static by default — no agent execution, tool calls, LLM calls, or network access.

Agents Shipgate is an open-source CLI and GitHub Action for local-first, static
Tool-Use Readiness review. It scans MCP, OpenAPI, OpenAI Agents SDK, Anthropic
Messages API, Google ADK, LangChain/LangGraph, CrewAI, OpenAI API, Codex repo
config, Codex plugin, n8n, and Conductor OSS workflow artifacts, then writes a
deterministic **Tool-Use Readiness Report** before your agent gets
production-like permissions.

## Application agent PRs without setup

Install the CLI to compare OpenAI Agents SDK and Google ADK tool bindings
across committed refs without a manifest or baseline.

```bash
agents-shipgate diff --application --workspace /path/to/repo --base BASE_SHA --head HEAD_SHA
```
