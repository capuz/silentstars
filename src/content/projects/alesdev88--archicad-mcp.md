---
repo: "alesdev88/Archicad-MCP"
name: "Archicad-MCP"
description: "MCP server for Archicad 29 — connects Claude and other MCP clients to a running Archicad: delivery-readiness QA from YAML rules, plus full JSON API and Tapir access"
readmeQualityOk: true
url: "https://github.com/alesdev88/Archicad-MCP"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [57, 43]
topics: ["aec", "archicad", "automation", "bim", "claude", "mcp", "mcp-server", "model-context-protocol", "python", "quality-assurance"]
stars: 18
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-16T09:28:20Z"
lastCommitAt: "2026-12-07T10:30:02Z"
lastReleaseAt: "2026-09-05T17:05:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 40
maintainers: ["alesdev88"]
openGraphImageUrl: "https://opengraph.githubassets.com/3e7cd73aaf28baa7eb2a08e3b9450931f21d523cbb4dcc72c2b3659c0b07dcda/alesdev88/Archicad-MCP"
---

# Archicad MCP

Connects Claude, ChatGPT or any MCP client to a running **Archicad 29** (30 works
too) on macOS and Windows. You ask in plain language; the server does it through
Archicad's JSON API and the
[Tapir](https://github.com/ENZYME-APD/tapir-archicad-automation) add-on.

- **Check a model against office standards.** YAML rules run against the open
  model: pass or fail, a score, and the failing elements, highlighted or turned
  into issues.
- **Find, read and change elements.** Criteria queries, properties,
  classifications, GDL and IFC data, favourites, attributes, clash checks.
- **Create elements.** Walls, slabs, columns, doors and windows, zones, stairs,
  dimensions and 40-odd more types.
- **Everything else.** About 800 official and Tapir commands through one gateway.

> **Warning**
>
> **Save before reading properties.** Archicad 29 can crash on a property read,
> even of one element, taking unsaved work with it. The server cannot prevent it.
> Ask the client to run `save_project` first, and see
> [Known issues](https://github.com/alesdev88/Archicad-MCP/blob/HEAD/docs/known-issues.md).
