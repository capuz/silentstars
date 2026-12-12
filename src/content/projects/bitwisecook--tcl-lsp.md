---
repo: "bitwisecook/tcl-lsp"
name: "tcl-lsp"
description: "An LSP for Tcl 8.4-9.1, F5 iRules, F5 iApps and other Tcl dialects"
readmeQualityOk: true
url: "https://github.com/bitwisecook/tcl-lsp"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
stars: 76
forks: 8
openIssues: 57
closedIssues: 1181
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2026-03-13T15:52:04Z"
lastCommitAt: "2026-12-12T17:55:04Z"
lastReleaseAt: "2026-03-30T21:43:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 41
maintainers: ["claude", "bitwisecook"]
openGraphImageUrl: "https://opengraph.githubassets.com/5de5721d824f6192c888095e20405a01875191415f5dec1a574d8f9ee7bf1da3/bitwisecook/tcl-lsp"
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
