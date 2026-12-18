---
repo: "levibe/claude-code-statusline"
name: "claude-code-statusline"
description: "Fast, clean and customizable Claude Code statusline, written in Rust: context and throughput at a glance, rate limits and prompt cache only when they're running out"
readmeQualityOk: true
url: "https://github.com/levibe/claude-code-statusline"
language: "Shell"
languages: ["Shell", "Rust"]
languagePcts: [58, 42]
topics: ["claude-code", "cli", "posix-shell", "statusline", "ai-tools", "developer-tools", "terminal", "claude", "claude-plugin", "rust"]
stars: 8
forks: 3
openIssues: 5
closedIssues: 25
watchers: 1
contributors: 5
recentReleases: 6
createdAt: "2026-03-25T07:26:19Z"
lastCommitAt: "2026-12-18T22:02:20Z"
lastReleaseAt: "2026-12-01T07:36:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 72
maintainers: ["levibe", "xeeban"]
openGraphImageUrl: "https://opengraph.githubassets.com/1135f1ed8124f97c8f65dacb7c86351071f0615cb5f6cb370e60b193285b1c57/levibe/claude-code-statusline"
---

# claude-code-statusline

A fast, clean and customizable Claude Code statusline, written in Rust. It shows branch, diff, model, context, throughput, pull request, rate limits, and prompt cache, with optional session name, machine name, project folder, and cost.

## Design principles

- **Essential**: relevant indicators shown without extra labels, dividers, or empty states
- **Quiet**: supporting the main action, not competing with it
- **Fast**: the native binary redraws in milliseconds, even deep into a long session
- **Terminal-first**: plain text symbols, no emojis
