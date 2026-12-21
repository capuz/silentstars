---
repo: "Cito/obsidian-tasks-engine-mcp"
name: "obsidian-tasks-engine-mcp"
description: "The real Obsidian Tasks query engine, as an MCP server"
readmeQualityOk: true
url: "https://github.com/Cito/obsidian-tasks-engine-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [85]
topics: ["llm", "llm-tools", "mcp", "mcp-server", "model-context-protocol", "obsidian", "obsidian-md", "obsidian-tasks", "task-management"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-09-12T18:41:51Z"
lastCommitAt: "2026-12-21T11:01:28Z"
lastReleaseAt: "2026-10-25T17:03:34Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 37
maintainers: ["Cito", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1367592368/28c9bef4-2531-4dd2-a8c3-0d73ea9f41d6"
---

# Obsidian Tasks Engine MCP

**Your whole task list, one question away —
answered by the real Obsidian Tasks query engine.**

An [MCP](https://modelcontextprotocol.io) server that runs the **real query
engine of the [Obsidian Tasks](https://publish.obsidian.md/tasks/) plugin**
outside of [Obsidian](https://obsidian.md).

[Obsidian](https://obsidian.md) keeps your notes as plain Markdown files in a
folder called a vault, and the
[Obsidian Tasks](https://publish.obsidian.md/tasks/) plugin
([source](https://github.com/obsidian-tasks-group/obsidian-tasks)) turns the
`- [ ] …` lines in them into real tasks, with due dates, recurrence and
dependencies between them. What makes the plugin worth building on, though, is
its **[query language]**: instructions such as `not done`, `due before
tomorrow`, `is not blocked` or `group by filename`, written one per line,
across forty kinds of filter.
