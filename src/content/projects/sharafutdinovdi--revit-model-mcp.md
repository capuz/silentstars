---
repo: "sharafutdinovdi/revit-model-mcp"
name: "revit-model-mcp"
description: "MCP server for Autodesk Revit 2022-2027: talk to live models from Claude, Cursor or any MCP client. One undo per change, read-only switch, MSI and Intune ready."
readmeQualityOk: true
url: "https://github.com/sharafutdinovdi/revit-model-mcp"
homepage: "https://sharafutdinovdi.github.io/revit-model-mcp/"
language: "C#"
languages: ["C#", "Python"]
languagePcts: [66, 33]
topics: ["bim", "claude", "dotnet", "mcp", "mcp-server", "python", "revit", "revit-api", "aec", "ai-agents"]
stars: 47
forks: 9
openIssues: 1
closedIssues: 189
watchers: 1
contributors: 2
recentReleases: 4
createdAt: "2026-09-11T12:07:26Z"
lastCommitAt: "2026-12-27T07:43:13Z"
lastReleaseAt: "2026-10-06T00:51:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 47
maintainers: ["sharafutdinovdi", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1366018612/e0397166-965e-4c24-b0ac-0a2c2e80586d"
discussionCount: 2
---

Model MCP is a Revit MCP server (Model Context Protocol) that connects Claude Desktop, Claude Code, Codex, Cursor or any MCP client that starts a stdio server to a live Revit project.
Ask questions about the model, check it, and change it in plain language.
Committed transactional model edits create one named Undo entry in Revit.
Read-only mode is one switch away.

## What's new in 3.0

Install pack flow, as shown in Revit 2026:

Try the ready-to-install starter pack [`examples/model-qa-starter.mcptools.json`](https://github.com/sharafutdinovdi/revit-model-mcp/blob/HEAD/examples/model-qa-starter.mcptools.json): linked clash check, model cleanup and hidden element diagnostics.
See the [My tools guide](https://github.com/sharafutdinovdi/revit-model-mcp/blob/HEAD/docs/my-tools.md) and the [changelog](https://github.com/sharafutdinovdi/revit-model-mcp/blob/HEAD/CHANGELOG.md).

## Install in five minutes

Use Windows 10 or 11 with Revit 2022-2027 and an installed local MCP client.
