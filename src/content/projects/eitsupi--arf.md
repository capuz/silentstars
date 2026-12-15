---
repo: "eitsupi/arf"
name: "arf"
description: "Alternative R Frontend — a modern R console written in Rust"
readmeQualityOk: true
url: "https://github.com/eitsupi/arf"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
topics: ["r", "rust", "console", "terminal"]
stars: 412
forks: 9
openIssues: 7
closedIssues: 64
watchers: 6
contributors: 4
recentReleases: 0
createdAt: "2026-01-13T11:16:59Z"
lastCommitAt: "2026-12-15T15:08:23Z"
lastReleaseAt: "2026-02-26T15:36:53Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 97
undervaluedScore: 32
maintainers: ["eitsupi", "dependabot[bot]", "brancengregory"]
openGraphImageUrl: "https://opengraph.githubassets.com/3d2ca6c86cc940fe159bc1caa64e593fd4a3ffbc7259e72516fee48a7080a6ec/eitsupi/arf"
discussionCount: 8
---

# 🐶 arf console

*Alternative R Frontend*

**arf** is a cross-platform R console written in Rust.

> **Warning**
>
> arf is under active development. The configuration file format and history file format are not yet stable and may change without notice in future versions.

## Features

- Single binary with no runtime dependencies
- Cross-platform: Linux, macOS, and Windows
- R version selection via [rig](https://github.com/r-lib/rig) (switch within a session, or experimental per-directory auto-switching)
- Vi and Emacs editing modes
- Multiline editing with proper indentation
- Auto-matching brackets and quotes (with smart skip-over)
- Tab completion for R objects, functions, and file paths inside strings
- fzf-style history search with `Ctrl+R`; import from radian or `.Rhistory`
- Customizable keyboard shortcuts (`Alt+-` → ` <- `, `Alt+P` → ` |> `)
- Command status indicator (shows error symbol when previous command failed)
- Fuzzy help browser with `:help` or `:h` — search across all installed packages
- Tree-sitter based syntax highlighting with customizable colors
- Reprex mode with optional formatting via [Air](https://github.com/posit-dev/air) 0.9.0+ or…
