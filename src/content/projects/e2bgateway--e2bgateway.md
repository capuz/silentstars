---
repo: "e2bgateway/e2bgateway"
name: "e2bgateway"
description: "E2BGateway is a unified gateway that enables the official E2B client to interoperate with multiple agent runtimes including agent-sandbox and OpenSandbox, delivering standardized sandbox APIs for AI agents."
readmeQualityOk: true
url: "https://github.com/e2bgateway/e2bgateway"
homepage: "https://deepwiki.com/e2bgateway/e2bgateway"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["e2b", "e2b-code-interpreter", "e2b-sandbox", "gateway", "agent-sandbox", "ai-agents", "code-interpreter", "kubernetes", "llm", "mcp"]
stars: 11
forks: 10
openIssues: 21
closedIssues: 30
watchers: 1
contributors: 6
recentReleases: 3
createdAt: "2026-07-27T11:28:15Z"
lastCommitAt: "2026-12-16T02:10:02Z"
lastReleaseAt: "2026-11-18T07:45:44Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 88
undervaluedScore: 67
maintainers: ["dependabot[bot]", "dongjiang1989", "WZH8898"]
openGraphImageUrl: "https://opengraph.githubassets.com/70bb5481854ecf60c0ff80d717506ef71d251e672dc64d1210c707e7d2ba5a30/e2bgateway/e2bgateway"
---

# E2BGateway

  The <strong>E2B-compatible</strong> gateway for AI agent sandboxes — one API, any backend.

E2BGateway acts as an abstraction gateway layer for AI agent sandboxes. It provides a fully compatible interface aligned with the official E2B client protocol, transparently routing requests to diverse underlying agent runtime implementations such as [agent-sandbox](https://github.com/kubernetes-sigs/agent-sandbox) and OpenSandbox.

## Why E2BGateway?

- **Eliminate vendor lock-in** — Write once, run against any sandbox backend
- **Zero-code migration** — Existing E2B SDK users connect with only a URL change
- **Multi-backend routing** — Dynamic routing, load balancing, and failover between sandbox clusters
- **Production ready** — Auth, rate limiting, audit logging, and OpenTelemetry observability built-in
