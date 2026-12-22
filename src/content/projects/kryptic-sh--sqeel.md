---
repo: "kryptic-sh/sqeel"
name: "sqeel"
description: "Fast, vim-native SQL client. No Electron. No JVM. No bullshit."
readmeQualityOk: true
url: "https://github.com/kryptic-sh/sqeel"
homepage: "https://sqeel.kryptic.sh/"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 10
forks: 0
openIssues: 36
closedIssues: 23
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-04-21T13:44:41Z"
lastCommitAt: "2026-12-22T17:08:15Z"
lastReleaseAt: "2026-05-05T15:25:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 76
undervaluedScore: 46
maintainers: ["mxaddict", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b3d448d3f20a2b63cb006ea10799711ea2d17397dcc00635232e75d3361b785e/kryptic-sh/sqeel"
fundingLinks: ["GITHUB:https://github.com/mxaddict", "KO_FI:https://ko-fi.com/mxaddict"]
---

# sqeel

Vim-modal SQL client for the terminal with LSP-aware editing. Native Rust TUI.
No Electron. No JVM.

Modal SQL client built with [`ratatui`](https://crates.io/crates/ratatui). Vim
bindings powered by [hjkl-engine](https://crates.io/crates/hjkl-engine).

## Status

`0.8.x` — active development. MySQL, SQLite, PostgreSQL, and DuckDB support;
full vim modal engine; LSP integration (`sqls`) with completions, hover, and
goto-definition; tree-sitter SQL syntax highlighting; schema browser; per-tab
connections; headless `-e` mode for scripts; destructive-statement guard; splash
screen; tmux/SSH-friendly leader bindings. See [CHANGELOG.md](https://github.com/kryptic-sh/sqeel/blob/HEAD/CHANGELOG.md).

## Supported platforms

Each release publishes binary artifacts for:
