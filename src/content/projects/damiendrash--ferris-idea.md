---
repo: "DamienDrash/ferris-idea"
name: "ferris-idea"
description: "Ferris IDEA: an open-source, Rust-native IDE for code and databases whose operations are MCP tools for AI agents. Stable."
readmeQualityOk: true
url: "https://github.com/DamienDrash/ferris-idea"
homepage: "https://damiendrash.github.io/ferris-idea/"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["ai-agents", "code-editor", "database-tools", "developer-tools", "ide", "mcp", "rust", "sql", "llm", "stable"]
stars: 27
forks: 2
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-16T18:18:26Z"
lastCommitAt: "2026-12-24T03:17:35Z"
lastReleaseAt: "2026-12-22T09:08:43Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 86
undervaluedScore: 37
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
