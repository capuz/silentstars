---
repo: "browser-to-mcp/browser-to-mcp"
name: "browser-to-mcp"
description: "Turn reviewed browser workflows into typed, reliable MCP tools."
readmeQualityOk: true
url: "https://github.com/browser-to-mcp/browser-to-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 5
forks: 0
openIssues: 9
closedIssues: 32
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-23T09:09:05Z"
lastCommitAt: "2026-12-01T11:58:23Z"
lastReleaseAt: "2026-07-26T20:06:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 52
maintainers: ["gauravyad86", "gauravyad87"]
openGraphImageUrl: "https://opengraph.githubassets.com/80fabfd065ad4783a0af6e6a422c6f8ad93410636442cbfc3dc0610430238c98/browser-to-mcp/browser-to-mcp"
---

# browser-to-mcp

Turn reviewed browser workflows into typed, read-only MCP tools.

Record a public browser task, review it with `author`, or write a workflow in YAML.
You can also [prepare a draft from a website and a written task](https://github.com/browser-to-mcp/browser-to-mcp/blob/HEAD/docs/TASK_BUILDER.md)
through Codex/Claude MCP tools, a configured model API, or an optional local model.
The project validates the permissions,
runs the workflow in Chromium, and exposes each valid workflow as an MCP tool.
Before approving a new draft, [test it against independent expected answers](https://github.com/browser-to-mcp/browser-to-mcp/blob/HEAD/docs/DRAFT_CHECKS.md).
The report belongs to that exact draft; changing it requires new checks.
See the [three-layout release checks](https://github.com/browser-to-mcp/browser-to-mcp/blob/HEAD/docs/RELEASE_CHECKS.md) for repeated calls
and the remaining live-site and user checks.
The [shared catalog tool](https://github.com/browser-to-mcp/browser-to-mcp/blob/HEAD/docs/CATALOG.md) gives approved catalogs one consistent interface.

## Quick start

```bash
uv sync --all-groups
uv run playwright install chromium
```

Run a workflow directly:
