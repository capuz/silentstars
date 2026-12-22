---
repo: "babs/mcp-auth-proxy"
name: "mcp-auth-proxy"
description: "OAuth 2.1 + OIDC bridge for private MCP servers. Stateless, replay-safe, audit-defensible. Bring any IdP — Keycloak to Entra."
readmeQualityOk: true
url: "https://github.com/babs/mcp-auth-proxy"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["authentication", "mcp", "mcp-security", "oidc", "oauth2-1"]
stars: 18
forks: 4
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-04-02T03:03:38Z"
lastCommitAt: "2026-12-22T12:38:04Z"
lastReleaseAt: "2026-10-06T06:51:14Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 58
maintainers: ["babs", "clklachu", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1199076300/0fd65c10-8d86-4a40-8975-1e0fea77acfb"
---

# mcp-auth-proxy

> OAuth 2.1 authorization server that fronts any OIDC IdP, so MCP clients
> can speak to your private MCP server without you writing a single line
> of auth code.

---

```
┌──────────────────┐      ┌────────────────────┐      ┌─────────────────┐
│ Claude / Cursor  │ ───► │  mcp-auth-proxy    │ ───► │ private MCP     │
│ Claude Code      │      │  OAuth 2.1 AS      │      │ server          │
│ MCP Inspector    │ ◄─── │  (this project)    │ ◄─── │ (unchanged)     │
└──────────────────┘      └────────┬───────────┘      └─────────────────┘
                                   │
                                   ▼
                          ┌────────────────────┐
                          │  your OIDC IdP     │
                          │  Keycloak · Entra  │
                          │  Auth0 · Okta · …  │
                          └────────────────────┘
```
