---
repo: "Tusk-PHP/lsp"
name: "lsp"
description: "High-performance, open-source PHP language server and MCP server written in Go, with deep ecosystem awareness and advanced code intelligence."
readmeQualityOk: true
url: "https://github.com/Tusk-PHP/lsp"
homepage: "https://unikia.es/en/tusk-php/"
language: "Go"
languages: ["Go"]
languagePcts: [92]
topics: ["language-server-protocol", "neovim", "php8", "vscode", "zed", "developer-tools", "intellisense", "language-server", "laravel", "mcp-server"]
stars: 18
forks: 4
openIssues: 62
closedIssues: 345
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-03-09T09:38:48Z"
lastCommitAt: "2026-12-24T10:38:47Z"
lastReleaseAt: "2026-05-28T14:06:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 60
maintainers: ["d8vjork"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc136a9accf30590a8f6fc334b6c6cc79107176d12c59ab3f98b2ee4b41e732a/Tusk-PHP/lsp"
discussionCount: 0
---

One small Go binary, focused on plain PHP and framework-specific intelligence.

---

## Why Tusk PHP

|   |   |
|---|---|
| ⚡ **First answer in 116 ms** | On the 23,800-file Filament demo app, Tusk PHP answers its first cross-file request in 116 ms and peaks at 279 MB. Intelephense needs 5.7 s and 1118 MB. [See the benchmarks](#benchmarks). |
| 🧠 **Understands your framework** | `app('request')->`, `$container->get(...)`, `#[Autowire]` and interface bindings resolve to the concrete class, also through your own `resolve($class)` helpers that call the container, for completion, hover and go-to-definition. |
| 🌍 **Works where you work** | Local projects, **Remote SSH** in VS Code and Zed, **vscode.dev** (in the browser, through WebAssembly), and any editor that speaks LSP. |
| 🤖 **Talks to your AI agent** | `tusk-php mcp` gives Claude Code, Codex and Cursor the same index your editor uses: symbols, diagnostics, routes, models, test coverage and your database schema. Claude Code gets it all from one [plugin](https://github.com/Tusk-PHP/claude-plugin). |
