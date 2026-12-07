---
repo: "timorunge/lore"
name: "lore"
description: "Local knowledge base for 90+ document formats. CLI search + MCP server. No cloud, no API keys."
readmeQualityOk: true
url: "https://github.com/timorunge/lore"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["knowledge-base", "mcp", "cli", "full-text-search", "local-first", "rust", "ai-agents", "developer-tools", "document-search", "mcp-server"]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 1
createdAt: "2026-05-05T10:58:29Z"
lastCommitAt: "2026-12-07T12:28:55Z"
lastReleaseAt: "2026-10-28T23:52:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 37
maintainers: ["timorunge", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c694bab1de664771429bf62cb5ea9f3dc5ac050f27da7145dfcff5537d8d0380/timorunge/lore"
discussionCount: 0
---

# lore

A local knowledge base you can search from the terminal or serve to
agents over MCP. lore ingests your documents -- local files, websites,
git repos, feeds, S3, YouTube, email, shell commands, upstream MCP
servers, 90+ formats -- and indexes everything with full-text search.
No external services, no infrastructure to manage. One binary, one
config, one store -- or as many as you need.

Think `man` pages for your projects -- for humans and agents alike.

## Install

Install script (Linux and macOS):

```bash
curl -fsSL https://github.com/timorunge/lore/releases/latest/download/lore-cli-installer.sh | bash
```

Homebrew (macOS and Linux):

```bash
brew install timorunge/tap/lore-cli
```

Or download a pre-built binary directly from the
[releases page](https://github.com/timorunge/lore/releases).

> **Windows:** Pre-built binaries are available for Linux and macOS.
> On Windows, use [WSL](https://learn.microsoft.com/en-us/windows/wsl/)
> (recommended) or build from source with `cargo install` (OCR requires
> cmake and is not supported on MSVC -- omit with `--no-default-features
> --features ingest,mcp`).

Build from source:
