---
repo: "sattyamjjain/agent-audit-kit"
name: "agent-audit-kit"
description: "Static scanner for MCP-connected AI agent pipelines. 869 rules across 14 categories (427 detection rules and 442 per-CVE version pins), 18 compliance frameworks, rules mapped to every OWASP Agentic and MCP Top 10 entry, GitHub Action, SARIF, public CVE-to-rule ledger."
readmeQualityOk: true
url: "https://github.com/sattyamjjain/agent-audit-kit"
homepage: "https://auditkit.sattyamjjain.in"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agent", "ai-security", "claude-code", "github-action", "mcp", "mcp-security", "owasp", "sarif", "scanner", "security"]
stars: 12
forks: 2
openIssues: 7
closedIssues: 989
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-04-05T15:12:41Z"
lastCommitAt: "2026-12-28T13:35:01Z"
lastReleaseAt: "2026-04-29T07:16:01Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 100
undervaluedScore: 64
maintainers: ["sattyamjjain", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ec9a6ebd55ada6e5f5a745352edf2796fdfa6210ee8d5595f760fd721d77ef1a/sattyamjjain/agent-audit-kit"
discussionCount: 0
---

<a href="https://github.com/sattyamjjain/agent-audit-kit/blob/main/benchmarks/false_positive/RESULTS.md"><img src="https://img.shields.io/badge/benign--slice%20534%20MCP%20configs-0%20HIGH%2FCRIT%20findings%2C%200%20false-brightgreen.svg" alt="Benign-slice false-positive measurement: 534 MCP configs scanned, no HIGH/CRITICAL finding to judge"></a>

Static security scanner for MCP-connected AI agent pipelines. It finds
misconfigurations, hardcoded secrets, tool poisoning, rug pulls, trust-boundary
violations and tainted data flows across **25 agent platforms**, and maps what it
finds to the controls of 18 compliance frameworks.

It runs fully offline on Linux, macOS and Windows. No account, no telemetry, no
model in the loop.

## Quick start

```bash
uvx agent-audit-kit scan .
pipx install agent-audit-kit
pip install agent-audit-kit
docker run --rm -v "$PWD":/project ghcr.io/sattyamjjain/agent-audit-kit:0.7.16 scan /project
```
