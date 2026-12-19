---
repo: "stoa-platform/stoa"
name: "stoa"
description: "Open-source API and Model Context Protocol (MCP) gateway for AI agents, with access control, credential brokering, and audit logging."
readmeQualityOk: true
url: "https://github.com/stoa-platform/stoa"
homepage: "https://gostoa.dev"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [43, 26]
topics: ["api-management", "mcp", "multi-tenant", "observability", "agent-security", "ai-agents", "api-gateway", "go", "kubernetes", "model-context-protocol"]
stars: 10
forks: 3
openIssues: 17
closedIssues: 80
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-01-08T17:49:53Z"
lastCommitAt: "2026-12-19T09:13:57Z"
lastReleaseAt: "2026-03-25T11:22:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 96
undervaluedScore: 72
maintainers: ["caboulicam"]
openGraphImageUrl: "https://opengraph.githubassets.com/48dc6426eddd30c1cbfc8e758fb123a6743f140d49a2bb65916dda2fd9473cda/stoa-platform/stoa"
discussionCount: 1
---

Access control, credential brokering, and audit logging between your agents and the APIs they call.

## Keep your coding agents, take their API keys away

Coding agents such as **Claude Code, Codex, Vibe, and Gemini CLI** often keep
plaintext API keys in local config files, with no per-tool limit on what those
keys can do. STOA sits between the agents and your APIs:

- **Access control** — each agent gets a signed role that limits which tools it
  can call and with which arguments (for example, refunds capped at 50 EUR).
- **Credential brokering** — agents never hold the upstream API key; the gateway
  adds it to allowed calls only.
- **Audit logging** — allowed and refused calls stay visible, including why a
  request was allowed or denied.

Signed roles and credential brokering for agent tools are in `preview`.

## Local demo

Follow the [local demo runbook](https://github.com/stoa-platform/stoa/blob/HEAD/docs/runbooks/demo-local.md).
