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
forks: 2
openIssues: 15
closedIssues: 77
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-01-08T17:49:53Z"
lastCommitAt: "2026-12-15T14:50:22Z"
lastReleaseAt: "2026-03-25T11:22:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 97
undervaluedScore: 70
maintainers: ["caboulicam"]
openGraphImageUrl: "https://opengraph.githubassets.com/09c20758eaa92f5ab8e5d855fb9813e1ef22abf9d577af3c4433785bb5142345/stoa-platform/stoa"
discussionCount: 1
---

# STOA — keep your coding agents, take their API keys away

## The problem

Coding agents such as **Claude Code, Codex, Vibe, and Gemini CLI** commonly store
plaintext API keys in local config files and environment variables. Provider
credentials alone do not enforce tool-specific argument limits.

## How STOA solves it

- **Key-free agents (`preview`)** — keep provider and upstream API keys out of
  agent configs. The local scenario runs key-free agent containers while
  `stoa-gateway` injects the simulated backend credential
  (`caller_auth_headers_seen=0`). The gateway also includes Rust unit tests for
  the AES-256-GCM operator vault format (local `stoactl` vault commands are not
  yet shipped in `stoa-go/`).
- **Signed roles with argument caps (`preview`)** — Ed25519-signed roles restrict
  which tools agents can call and what arguments they can pass. The gateway
  refuses refunds above the example `50 EUR` cap before calling the upstream
  service.
- **Local without an IdP, enterprise IdP ready** — evaluate agent roles locally
  without an IdP or cloud account.
