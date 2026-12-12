---
repo: "alex09x/prod-code"
name: "prod-code"
description: "Remote code intelligence and build server for AI coding agents via MCP: semantic navigation, safe refactoring, builds and tests on remote nodes."
readmeQualityOk: true
url: "https://github.com/alex09x/prod-code"
homepage: "https://prod.codes"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["code-intelligence", "developer-tools", "go", "gopls", "language-server", "lsp", "mcp", "model-context-protocol", "rust", "rust-analyzer"]
stars: 9
forks: 1
openIssues: 16
closedIssues: 1124
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-09-19T03:29:40Z"
lastCommitAt: "2026-12-12T18:25:47Z"
lastReleaseAt: "2026-12-10T13:42:23Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 99
undervaluedScore: 64
maintainers: ["alex09x"]
openGraphImageUrl: "https://opengraph.githubassets.com/0e418e6d02acdf4f202148163f6b3400046152de9b3b82c6821c54aa1144efd2/alex09x/prod-code"
---

# ⚡ `prod-code`
### Remote code intelligence for fleets of coding agents

  Your checkout is mirrored to a gateway that keeps a warm analyzer for it and runs commands
  there. Rust is served by Rust Intelligence (ridx) by default, with in-process rust-analyzer as
  the alternative; gopls, clangd, TypeScript, pyright and sourcekit-lsp run as child servers.
  Agents reach it as MCP tools, editors as a drop-in language server.

---

## Why

A language server was designed for one human typing in one checkout. What runs on a machine
now is a fleet: a resident agent in the main checkout, workers in their own worktrees, each
asking the analyzer the kind of question a human asks once a minute and asking it ten times a
second. Every worktree brings its own analyzer and its own `mitts test`, and they share the
cores with your editor.

`prod-code` moves all of it one hop away. Measured on this repository, with nothing compiled
on the laptop:
