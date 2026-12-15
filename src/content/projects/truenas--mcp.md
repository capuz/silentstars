---
repo: "truenas/mcp"
name: "mcp"
description: "Official TrueNAS MCP"
readmeQualityOk: true
url: "https://github.com/truenas/mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 30
forks: 2
openIssues: 1
closedIssues: 41
watchers: 0
contributors: 11
recentReleases: 10
createdAt: "2026-12-01T18:42:11Z"
lastCommitAt: "2026-12-15T15:08:11Z"
lastReleaseAt: "2026-12-08T20:35:04Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 47
maintainers: ["truenas-agent-developer", "aervin"]
openGraphImageUrl: "https://opengraph.githubassets.com/07a4a7fc820d3a53747bbee061b4986f9543602cb0de011afb17fe0e5d87195e/truenas/mcp"
---

# TrueNAS MCP

TrueNAS management over the [Model Context Protocol](https://modelcontextprotocol.io),
as two npm packages built from this repository:

| Package | Directory | What it is |
|---|---|---|
| [`@truenas/mcp`](https://github.com/truenas/mcp/blob/HEAD/packages/server) | `packages/server` | The standalone server. Run it from any MCP host, such as Claude Desktop, against your own TrueNAS systems and API keys. No cloud account. |
| [`@truenas/mcp-base`](https://github.com/truenas/mcp/blob/HEAD/packages/base) | `packages/base` | The shared core: tool catalog, system registry, plan and confirm safety model, multi-system fan-out. A plain TypeScript library with no environment assumptions, for embedding the tool layer in another host, such as a browser. |

The server is one consumer of the base; the TrueNAS Connect UI is another.
