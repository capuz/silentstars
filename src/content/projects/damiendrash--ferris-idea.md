---
repo: "DamienDrash/ferris-idea"
name: "ferris-idea"
description: "Open-source IDE written in Rust with a built-in SQL client and an MCP server for AI coding agents. Code, debugger, Git, PostgreSQL, MySQL and SQLite in one window. macOS, Linux, Windows preview."
readmeQualityOk: true
url: "https://github.com/DamienDrash/ferris-idea"
homepage: "https://damiendrash.github.io/ferris-idea/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["ai-agents", "code-editor", "developer-tools", "ide", "mcp", "rust", "sql", "llm", "open-source", "ai-coding"]
stars: 109
forks: 8
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-16T18:18:26Z"
lastCommitAt: "2026-12-26T22:51:19Z"
lastReleaseAt: "2026-12-22T09:08:43Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 33
maintainers: ["DamienDrash"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1460394874/e23282c7-6403-44f6-9571-d425a85245ed"
fundingLinks: ["GITHUB:https://github.com/DamienDrash"]
discussionCount: 0
promoted: true
postedAt: "2026-12-23T01:24:16.424Z"
---

A Rust-native IDE with a built-in SQL client, where you and the AI you choose build software together.

  and an IDE your AI agent can operate, under rights you grant.</b>

Ferris IDEA is an open-source desktop IDE written in Rust: editor, code insight, refactoring,
debugger, Git, database tools, HTTP client and terminal in one native window. Its target is the
functional scope of IntelliJ IDEA Ultimate, database tools included, and it goes further where work
has changed: it is also what we call an **IDE AI harness**. More than 500 of its operations are
typed MCP tools, so the agent you bring can rename a symbol, stop at a breakpoint or run SQL
through the IDE instead of through a shell. Every tool that changes something checks a right you
grant.

### Install in One Line

macOS on Apple Silicon, signed and notarized:

```sh
brew install --cask damiendrash/tap/ferris-idea
```

Give your agent the IDE, here Claude Code; no window has to be open:

```sh
claude mcp add ferris-idea -- ferris-idea mcp /path/to/project
```

Linux packages, the container image and every other way: [Install](#install).
