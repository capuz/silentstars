---
repo: "tavric-labs/mcp-runtime"
name: "mcp-runtime"
description: "A manager,registry,broker, and infrastructure to manage , deploy, govern, and use MCP servers."
readmeQualityOk: true
url: "https://github.com/tavric-labs/mcp-runtime"
homepage: "https://mcpruntime.org/"
language: "Go"
languages: ["Go"]
languagePcts: [80]
topics: ["mcp", "mcp-gateway", "mcp-platform", "mcp-runtime", "mcp-tools", "mcp-deployment", "kubernetes-deployment", "kubernetes-goclient", "kubernetes-operator", "devops-automation"]
stars: 10
forks: 2
openIssues: 29
closedIssues: 256
watchers: 0
contributors: 7
recentReleases: 5
createdAt: "2025-08-23T17:41:25Z"
lastCommitAt: "2026-12-27T15:42:45Z"
lastReleaseAt: "2026-10-05T02:30:23Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 97
undervaluedScore: 86
maintainers: ["Agent-Hellboy", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc7f33bb6d4e88df4cfe0e9bd319ef22aa5693e259aaa7fbf405657671ce6064/tavric-labs/mcp-runtime"
---

# MCP Runtime

MCP Runtime is a Kubernetes control plane for [Model Context Protocol](https://modelcontextprotocol.io/) servers. It deploys MCP servers into your cluster, enforces per-tool access policy on every call, and records each decision for audit.

The workflow has three steps:

1. **Describe your server** in `.mcp/servers.yaml`: each tool's name, the trust level it requires, and its side effect. `mcp-runtime server init` creates the file, and `--from-server` fills in tools from a running instance. Then `server build`, `server push`, and `server deploy` publish it.
2. **Grant access.** An access grant (`mcp-runtime access grant init`) lets a person, agent, or team call specific tools on that server, up to a maximum trust level and only with the side effects you allow.
3. **Open a session.** An agent session (`mcp-runtime access session init`) time-boxes that access for one agent, and you can revoke it at any time.
