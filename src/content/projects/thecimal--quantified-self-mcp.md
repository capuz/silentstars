---
repo: "Thecimal/quantified-self-mcp"
name: "quantified-self-mcp"
description: "Evidence-aware AI access to your personal health data. local storage, deterministic analytics, and claim-tier caveats so an AI agent can't present weak or incomplete data as a strong conclusion."
readmeQualityOk: true
url: "https://github.com/Thecimal/quantified-self-mcp"
homepage: "https://glama.ai/mcp/servers/Thecimal/quantified-self-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["local-first", "mcp", "sqlite", "ai-agents", "fastmcp", "health-data", "llm", "model-context-protocol", "privacy", "quantified-self"]
stars: 45
forks: 7
openIssues: 8
closedIssues: 35
watchers: 1
contributors: 3
recentReleases: 9
createdAt: "2026-08-25T07:19:29Z"
lastCommitAt: "2026-12-28T13:35:13Z"
lastReleaseAt: "2026-11-28T20:07:28Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 45
maintainers: ["Thecimal", "dependabot[bot]", "umutkeltek"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1345815145/dbca2ed6-f9d5-4f08-bea5-846d49aeb0c3"
discussionCount: 11
---

# Quantified Self MCP

**Evidence-aware AI access to your personal health data — local storage, deterministic analytics, and claim-tier caveats so an AI agent can't present weak or incomplete data as a strong conclusion.**

A local-first Model Context Protocol (MCP) server for personal health exports (Apple Health, Health Auto Export, HealthSave, Garmin, Fitbit, Oura, Health Connect, Google Fit, WHOOP v2 JSON, and CSV). Every analytical result carries source provenance, coverage/gap checks, and a `ClaimEvidence` tier — not just a number. Keep storage and math on your machine, use **LM Studio / Ollama** for local inference or connect **Claude Desktop / Cursor / Windsurf** with field-level redaction.

**New in 0.12: [live auto-sync](#live-auto-sync).** Pull your Oura data and receive Apple Health pushes from your phone with no manual exports, on a launchd/systemd schedule. Tokens stay in your OS keychain and data stays in your local SQLite.

---

## 🚀 Quick Start

About 15 minutes, with synthetic data: no health export, no clone, no Python code to edit.

### 1. Install

With [uv](https://docs.astral.sh/uv/getting-started/installation/), which installs into an isolated environment:
