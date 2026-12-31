---
repo: "Consiliency/pmcp"
name: "pmcp"
description: "MCP Gateway - A meta-server for minimal Claude Code tool bloat with progressive disclosure"
readmeQualityOk: true
url: "https://github.com/Consiliency/pmcp"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 24
forks: 4
openIssues: 67
closedIssues: 157
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2025-12-27T23:27:30Z"
lastCommitAt: "2026-12-31T11:26:09Z"
lastReleaseAt: "2026-12-31T07:03:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 93
undervaluedScore: 64
maintainers: ["ViperJuice", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1123923171/e9f3772c-f41c-4dd2-91eb-6a051fde688b"
---

# PMCP - Progressive MCP

**One MCP gateway for assistants that share tools, server configuration and operator policy.**

PMCP connects clients such as Claude Code and Codex to downstream services.
Clients can search compact tool cards, ask for an argument summary and invoke
an operation by ID. Downstream servers can start on demand.

## Why it exists

The Model Context Protocol (MCP) gives assistants a common way to call tools.
How much of a tool catalog reaches the model depends on the host. A host that
already defers tool definitions can use that feature with PMCP.

## Who it's for

Use PMCP when several clients need a shared set of integrations, startup rules
or output limits. For a single client with a few integrations, a direct MCP
connection may be simpler.
