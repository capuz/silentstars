---
repo: "libra-tools/libra"
name: "libra"
description: "Libra is evolving into an AI agent–native version control tools"
readmeQualityOk: true
url: "https://github.com/libra-tools/libra"
homepage: "https://libra.tools"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["rust", "vcs", "git", "jj", "pijul", "version-control", "version-manager", "versioning"]
stars: 104
forks: 161
openIssues: 46
closedIssues: 696
watchers: 1
contributors: 89
recentReleases: 0
createdAt: "2025-09-12T14:23:27Z"
lastCommitAt: "2026-12-20T09:32:57Z"
lastReleaseAt: "2026-03-28T13:40:15Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 99
undervaluedScore: 58
maintainers: ["genedna", "marshawcoco", "Lingbou"]
openGraphImageUrl: "https://opengraph.githubassets.com/6ddb8143ccb45de38f3fb763d39fcb946407cf9df770aea572cf3baea44f16a3/libra-tools/libra"
---

[中文](https://github.com/libra-tools/libra/blob/HEAD/README.zh-CN.md) | English

# Libra — An AI-native Extended VCS Built for Agents

**Versioning the entire software creation lifecycle, not just code.**

Libra is an AI-native version control system that combines Git-compatible code history with capture of external AI coding sessions. It records supported agents' session and checkpoint metadata and, when transcript content is available, stores redacted snapshots in `refs/libra/traces`, so developers can inspect the context behind changes and carry that history with a repository.

Libra fits into existing developer workflows through Git-compatible objects and wire protocols. Its capture hooks support Claude Code, Codex, and OpenCode; those tools run the coding agents, while Libra records their work.

---
