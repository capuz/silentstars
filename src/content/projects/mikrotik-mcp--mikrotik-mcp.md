---
repo: "mikrotik-mcp/mikrotik-mcp"
name: "mikrotik-mcp"
description: "MikroTik MCP connects Claude, Codex and other MCP clients to one or more MikroTik routers. Inspect the network, investigate a connection, preview changes and verify the result. The server runs on Bun and uses SSH by default; no agent is required on the router."
readmeQualityOk: true
url: "https://github.com/mikrotik-mcp/mikrotik-mcp"
homepage: "https://mikrotik-mcp.usestrict.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [73]
topics: ["ai", "mcp", "mikrotik", "mikrotik-mcp", "claude", "mikrotik-router", "mikrotik-routeros", "openai", "claude-code", "codex"]
stars: 55
forks: 12
openIssues: 0
closedIssues: 73
watchers: 1
contributors: 7
recentReleases: 10
createdAt: "2026-06-19T12:54:59Z"
lastCommitAt: "2026-12-31T11:19:10Z"
lastReleaseAt: "2026-12-31T10:14:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 48
maintainers: ["ali-master", "rexyzy"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1274373874/5f3496db-5a56-426b-9ab7-b4242ccf9bdf"
discussionCount: 0
promoted: true
postedAt: "2026-12-22T09:07:33.235Z"
---

RouterOS management, diagnostics and evidence for your AI assistant.</p>

**MikroTik MCP** connects Claude, Codex and other MCP clients to one or more MikroTik routers. Inspect the network, investigate a connection, preview changes and verify the result. The server runs on **Bun** and uses SSH by default; no agent is required on the router.

**[Documentation website →](https://mikrotik-mcp.usestrict.dev/docs)** · [Getting started](https://mikrotik-mcp.usestrict.dev/docs/guides/getting-started) · [AI installation prompt](https://mikrotik-mcp.usestrict.dev/docs/guides/installation-assistant) · [Tool reference](https://mikrotik-mcp.usestrict.dev/docs/reference) · [Central Proxy Portal](https://mikrotik-mcp.usestrict.dev/docs/guides/proxy-portal)

## Get connected

### Install the plugin

Install [Bun](https://bun.sh) and make sure your client can find `bun` on its `PATH`. The plugin runs `@usex/mikrotik-mcp@latest` with `bun x` and starts the local dashboard automatically.

**Codex**

```sh
codex plugin marketplace add mikrotik-mcp/mikrotik-mcp
codex plugin add mikrotik-mcp@mikrotik-mcp
```

**Claude Code**
