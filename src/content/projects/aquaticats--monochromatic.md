---
repo: "Aquaticats/Monochromatic"
name: "Monochromatic"
description: "TypeScript and Rust monorepo: Claude Code and Pi coding-agent plugins, a minimal MCP stdio server framework, custom oxlint plugins and a pluggable Rust linter, policy-aware git tooling, core TS libraries, Wayland desktop apps (GTK4 file manager, Slint terminal, true-peak music player), OpenTofu infra automation, and a personal site."
readmeQualityOk: true
url: "https://github.com/Aquaticats/Monochromatic"
language: "Rust"
languages: ["Rust", "HTML", "TypeScript"]
languagePcts: [35, 34, 24]
topics: ["ai-agents", "claude-code", "developer-tools", "linter", "mcp", "mise", "monorepo", "oxlint", "pnpm", "wayland"]
stars: 8
forks: 5
openIssues: 849
closedIssues: 6377
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2023-10-26T09:53:10Z"
lastCommitAt: "2026-12-24T10:31:29Z"
lastReleaseAt: "2026-05-17T22:06:10Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 97
undervaluedScore: 82
maintainers: ["Aquaticat", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/d3177089a21305806e50022ce4b6d101b7965af28c4323585b08b3eb72df8c58/Aquaticats/Monochromatic"
discussionCount: 0
postedAt: "2026-11-05T11:34:14.162Z"
---

# Monochromatic

A TypeScript and Rust monorepo (148 workspace packages plus 18 standalone Rust crates) for developer tooling,
coding-agent infrastructure,
custom linters,
desktop applications,
web applications,
and infrastructure automation.

## Highlights

**Minimal MCP server**:
[`mcp-stdio`](https://github.com/Aquaticats/Monochromatic/blob/HEAD/package/mcp/stdio/) implements Model Context Protocol revision 2026-07-28 over stdio,
with three runtime dependencies:
one workspace module,
`valibot`,
and `@valibot/to-json-schema`.
The official `@modelcontextprotocol/sdk` pulled 5.8 MB and 17 dependencies at audit time (Express,
Hono,
jose,
OAuth,
rate limiting,
SSE);
this package implements only JSON-RPC 2.0,
`server/discover`,
`tools/list`,
and `tools/call`.
