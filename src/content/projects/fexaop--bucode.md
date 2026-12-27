---
repo: "Fexaop/bucode"
name: "bucode"
description: "bucode repository"
readmeQualityOk: true
url: "https://github.com/Fexaop/bucode"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-25T11:10:38Z"
lastCommitAt: "2026-12-27T06:14:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 44
maintainers: ["Fexaop", "SockYeh"]
openGraphImageUrl: "https://opengraph.githubassets.com/8d3cfb3538e395cab5ee4dabc5c524413bf0e26216202f1490e4ace65263a0c4/Fexaop/bucode"
---

# bucode

**VS Code, rebuilt on [BUI](https://github.com/ppmpreetham/BUI)** — a native
code editor in Rust, drawn by the UI engine behind Blender instead of
Electron, Chromium and the DOM.

Inspired by [rscode](https://github.com/rokartur/rscode) (VS Code rebuilt in
Rust on GPUI), bucode takes the same idea to BUI's GPUI-compatible Rust API:
one native process, real widgets, no webview.

## Status

**bucode 0.2.0** is a heavy native workbench: rope-backed documents with
TextMate highlighting, an LSP client, a DAP debugger with breakpoints, call
stack, variables, watch and Debug Console, a PTY terminal, git source control,
a file watcher, async workspace search, a bottom panel, and a Bun extension
host that runs folders of VS Code-style extensions.

It is still not a 1:1 VS Code port — the extension host implements a focused
subset of the `vscode` API, and some workbench affordances remain approximate.
See [Roadmap and gaps](#roadmap-and-gaps).
