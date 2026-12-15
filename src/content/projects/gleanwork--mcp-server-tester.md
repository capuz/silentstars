---
repo: "gleanwork/mcp-server-tester"
name: "mcp-server-tester"
description: "Playwright-based testing and eval framework for MCP servers with LLM-as-a-judge"
readmeQualityOk: true
url: "https://github.com/gleanwork/mcp-server-tester"
homepage: "https://mcp-server-tester-docs.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 21
forks: 9
openIssues: 2
closedIssues: 8
watchers: 0
contributors: 15
recentReleases: 0
createdAt: "2025-11-23T02:06:29Z"
lastCommitAt: "2026-12-15T09:54:44Z"
lastReleaseAt: "2025-12-11T21:50:14Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 69
maintainers: ["steve-calvert-glean", "chenhao-yang-glean", "haowei-zhang-glean"]
openGraphImageUrl: "https://opengraph.githubassets.com/bff5802651c92dcdabc616b790b7f3c1b96f7ff0c087ad0ec5996839c06bc084/gleanwork/mcp-server-tester"
---

# <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/gleanwork/mcp-server-tester/main/assets/brand/mst-mark-heading-dark.svg"><img src="https://raw.githubusercontent.com/gleanwork/mcp-server-tester/main/assets/brand/mst-mark-heading.svg" alt="MST logo" height="34" align="absmiddle"></picture>&nbsp; MST (MCP Server Tester)

Testing, evals, and conformance for [Model Context Protocol (MCP)](https://modelcontextprotocol.io) servers. MST is published as `@gleanwork/mcp-server-tester`, and its CLI is `mst`.

Write deterministic Playwright tests against your MCP tools, or run data-driven eval datasets — including LLM-based evaluation of tool discoverability.

## Playwright Tests

The `mcp` Playwright fixture connects to your MCP server (stdio or HTTP) and exposes a high-level API for calling tools and asserting responses. Custom matchers keep assertions readable.
