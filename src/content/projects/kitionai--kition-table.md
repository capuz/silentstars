---
repo: "KitionAI/kition-table"
name: "kition-table"
description: "Kition Table: tables, views and dashboards in one file, for people and AI agents"
readmeQualityOk: true
url: "https://github.com/KitionAI/kition-table"
homepage: "https://kition.ai"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [64, 27]
topics: ["ai-agents", "database", "kanban", "khp", "kition", "mcp", "react", "rust", "spreadsheet", "sqlite"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-30T12:18:04Z"
lastCommitAt: "2026-12-29T00:13:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 54
maintainers: ["yoeren", "leecommit"]
openGraphImageUrl: "https://opengraph.githubassets.com/93d1ad57f2a59017ef7181cae5213c20e54df4be7732f2a1eb4e9eb751f24248/KitionAI/kition-table"
---

# Kition Table

**A table editor you can drop into your app, that people and AI agents edit together, in one
file that holds every table, view and dashboard.**

Typed fields · Links and lookups · Grid, kanban, gallery and calendar views · Dashboards · CSV,
TSV, Excel and ODS import · MCP tools for agents

[Use it in Kition](https://kition.ai) · [Embed it](#embed-it-in-your-app) · [Give it to your agent](#give-it-to-your-agent) · [Showcase](https://github.com/KitionAI/kition-showcase/tree/main/table) · [Developer docs](https://developer.kition.ai) · [KHP](https://github.com/kitharness/kitharness)

A Kition Table document is one `.ktable` file: a ZIP holding the document's content (its tables,
their typed fields and records, the views over them, and dashboards) and nothing of its history. The same Rust engine runs the editor in
the browser, compiled to WebAssembly, and serves agents headless, so a person and an agent work
on the same file. Every write an agent makes names what it read; a write that rests on something
someone else has since changed is refused instead of silently lost, and a write about something
else goes through.
