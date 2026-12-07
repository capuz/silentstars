---
repo: "bitwisecook/tcl-lsp"
name: "tcl-lsp"
description: "An LSP for Tcl 8.4-9.1, F5 iRules, F5 iApps and other Tcl dialects"
readmeQualityOk: true
url: "https://github.com/bitwisecook/tcl-lsp"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 75
forks: 8
openIssues: 151
closedIssues: 1059
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2026-03-13T15:52:04Z"
lastCommitAt: "2026-12-07T14:05:50Z"
lastReleaseAt: "2026-03-30T21:43:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 40
maintainers: ["bitwisecook", "codex", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c882774504a2aa9cb7f89135f689bb7242a44fd404ffa9e508d0965fa51e0395/bitwisecook/tcl-lsp"
---

# tcl-lsp

A language server for Tcl with multi-editor support.

> **New here?** See **[docs/capabilities.md](https://github.com/bitwisecook/tcl-lsp/blob/HEAD/docs/capabilities.md)** for how to
> leverage the three capabilities — the **f5-query** engine, the **Tcl
> compiler/analyser**, and the **BIG-IP registries** — from the CLI, Python, the
> LSP, MCP, and the browser. Live demos:
> [compiler explorer](https://bitwisecook.github.io/tcl-lsp/compiler-explorer/) ·
> [command registry spec studio](https://bitwisecook.github.io/tcl-lsp/spec-studio/) ·
> [BIG-IP report generator](https://bitwisecook.github.io/tcl-lsp/bigip-report-generator/) ·
> [example report](https://bitwisecook.github.io/tcl-lsp/bigip-report-demo/).

The server is a native Rust binary (`tcl-lsp-server`). It speaks LSP over
stdio, so it works with any LSP client. (The VS Code extension always launches
the bundled `tcl-lsp-server` binary.)

## Contents

**Start here** — [Install](#install) ·
[The seven you will use most](#the-seven-you-will-use-most) ·
[Full feature index](#full-feature-index)
