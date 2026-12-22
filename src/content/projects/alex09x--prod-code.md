---
repo: "alex09x/prod-code"
name: "prod-code"
description: "Remote code intelligence and build server for AI coding agents via MCP: semantic navigation, safe refactoring, builds and tests on remote nodes."
readmeQualityOk: true
url: "https://github.com/alex09x/prod-code"
homepage: "https://prod.codes/prod-code/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["code-intelligence", "developer-tools", "go", "gopls", "language-server", "lsp", "mcp", "model-context-protocol", "rust", "rust-analyzer"]
stars: 55
forks: 5
openIssues: 0
closedIssues: 1249
watchers: 2
contributors: 1
recentReleases: 9
createdAt: "2026-09-19T03:29:40Z"
lastCommitAt: "2026-12-22T19:32:24Z"
lastReleaseAt: "2026-12-22T13:31:48Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 100
undervaluedScore: 45
maintainers: ["alex09x", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1376679525/4c00501f-7da0-4f7c-a26d-fb1889fd5775"
---

**English** · [Русский](https://github.com/alex09x/prod-code/blob/main/readme/README.ru.md) · [简体中文](https://github.com/alex09x/prod-code/blob/main/readme/README.zh-CN.md) · [Español](https://github.com/alex09x/prod-code/blob/main/readme/README.es.md) · [Português (Brasil)](https://github.com/alex09x/prod-code/blob/main/readme/README.pt-BR.md) · [日本語](https://github.com/alex09x/prod-code/blob/main/readme/README.ja.md) · [Deutsch](https://github.com/alex09x/prod-code/blob/main/readme/README.de.md) · [Français](https://github.com/alex09x/prod-code/blob/main/readme/README.fr.md) · [한국어](https://github.com/alex09x/prod-code/blob/main/readme/README.ko.md) · [العربية](https://github.com/alex09x/prod-code/blob/main/readme/README.ar.md)

## What comes back to your editor

**LSP / MCP / CLI** → `prod-code` → `prod-code-server` → `gopls` · `ridx` · `go` · `cargo`

| prod-code | CLI |
|---|---|
| Find a definition → `double.go:2:6` | `prod-code def --symbol Double` |
| Run one test → `got 5` → `PASS` | `prod-code test TestDouble` |
| Build the package | `prod-code exec -- go build ./...` |
