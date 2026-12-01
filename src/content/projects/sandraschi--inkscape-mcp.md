---
repo: "sandraschi/inkscape-mcp"
name: "inkscape-mcp"
description: "Headless Inkscape SVG automation via FastMCP — 60+ ops: create, boolean, LPE, export, text, fleet pipeline. Batch without GUI tour. For Cursor / Claude Desktop. Webapp + Tauri."
readmeQualityOk: true
url: "https://github.com/sandraschi/inkscape-mcp"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [70, 21]
topics: ["inkscape", "mcp-server", "svg", "fastmcp", "framer-motion", "mcp", "nsis", "react", "tauri", "vector-graphics"]
stars: 112
forks: 20
openIssues: 1
closedIssues: 8
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-01-14T18:01:00Z"
lastCommitAt: "2026-12-01T11:59:20Z"
lastReleaseAt: "2026-09-28T00:44:30Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 43
maintainers: ["sandraschi", "dany-lopez-silttec", "krolco"]
openGraphImageUrl: "https://opengraph.githubassets.com/6809ed8bcb81ad23514c34e7235f4b310313950eb54ccd23399e1bbbdc0baedb/sandraschi/inkscape-mcp"
---

# Inkscape MCP — AI-powered vector graphics

AI agents create, edit, layer, animate, and export SVG files using Inkscape. Works as an MCP server (stdio/HTTP), Claude Desktop `.mcpb` bundle, webapp dashboard, or Windows desktop app.

## Preview

| Dashboard | Animation Studio | Layer Manager |
|-----------|-----------------|---------------|
|  |  |  |

*Animated SVG presets render live in the browser — no Inkscape CLI needed.*

## How it runs

| Mode | Inkscape | When |
|------|----------|------|
| **Headless (default)** | CLI via `inkscape --actions` | Batch processing, export, validation, fleet pipelines |
| **Live GUI (optional)** | Open Inkscape manually + `--active-window` | Interactive editing with agent co-pilot |

> **Headless by default** — no GUI needed for most operations.
