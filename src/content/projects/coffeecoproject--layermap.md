---
repo: "coffeecoproject/layermap"
name: "layermap"
description: "LayerMap MCP: a layered map of your codebase for coding agents: callers, callees and the impact of a change, for TypeScript, JavaScript, Go, Python and Java. MCP server, CLI, and plugins for Claude Code and Codex."
readmeQualityOk: true
url: "https://github.com/coffeecoproject/layermap"
homepage: "https://www.npmjs.com/package/layermap"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["call-graph", "claude-code", "code-map", "codex", "impact-analysis", "mcp", "claude-code-plugin", "code-graph", "code-intelligence", "codex-plugin"]
stars: 11
forks: 2
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-04T10:56:36Z"
lastCommitAt: "2026-11-28T06:30:01Z"
lastReleaseAt: "2026-10-09T11:29:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 58
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/a3c7353c14f16f2afc7f2980d63218ac19d878b29ab2e2f0dea8926b47a1164f/coffeecoproject/layermap"
---

# LayerMap

**English** · [中文](https://github.com/coffeecoproject/layermap/blob/main/README.zh-CN.md)

**LayerMap tells your coding agent what calls a function and what changing it affects, up to the HTTP routes, in one call.** With at most 15 requests, Claude Code on Opus 5.5 found **99.9%** of affected endpoints with LayerMap vs 76.0% without; with no limit, it found about the same and cost **48% less**, or 27% less without the task that gained most ([benchmark](https://github.com/coffeecoproject/layermap/blob/main/docs/benchmark.md)).

**Resolved by each language's compiler or type checker, not guessed from names by tree-sitter:** calls through interfaces, base classes, templates and decorators link as the compiler links them, for TypeScript, JavaScript, Go, Python and Java.

A layered map of your codebase for coding agents. LayerMap gives Claude Code, Codex, CodeBuddy
Code, Pi, DeepSeek Harness, Antigravity and other MCP clients read-only tools that answer, in one call, what an agent otherwise works out
with dozens of searches:
