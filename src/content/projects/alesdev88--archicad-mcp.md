---
repo: "alesdev88/Archicad-MCP"
name: "Archicad-MCP"
description: "MCP server for Archicad 26–30 — connects Claude and other MCP clients to a running Archicad: delivery-readiness QA from YAML rules, plus full JSON API and Tapir access"
readmeQualityOk: true
url: "https://github.com/alesdev88/Archicad-MCP"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [55, 45]
topics: ["aec", "archicad", "automation", "bim", "claude", "mcp", "mcp-server", "model-context-protocol", "python", "quality-assurance"]
stars: 24
forks: 3
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-16T09:28:20Z"
lastCommitAt: "2026-12-29T10:26:56Z"
lastReleaseAt: "2026-09-05T17:05:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 31
maintainers: ["alesdev88"]
openGraphImageUrl: "https://opengraph.githubassets.com/5eaa5b64f25742d05eff8011e409efa602d9aec55d3b94cd416b5f65abea7828/alesdev88/Archicad-MCP"
---

# Archicad MCP

Connects Claude, ChatGPT or any MCP client to a running **Archicad 26 to 30** on
macOS and Windows. You ask in plain language; the server does it through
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
