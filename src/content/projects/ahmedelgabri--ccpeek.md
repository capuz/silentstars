---
repo: "ahmedelgabri/ccpeek"
name: "ccpeek"
description: "Explore your Claude Code history, locally."
readmeQualityOk: true
url: "https://github.com/ahmedelgabri/ccpeek"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [76, 23]
topics: ["claude-code", "cli", "golang", "ai", "ai-agents", "codex", "cursor", "opencode", "pi"]
stars: 33
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-22T00:26:52Z"
lastCommitAt: "2026-12-15T09:56:51Z"
lastReleaseAt: "2026-03-07T21:46:15Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 45
maintainers: ["ahmedelgabri"]
openGraphImageUrl: "https://opengraph.githubassets.com/c42491c5a501aef3e959fa55eb9de98b0c720d404a92a692b4b89fce58316e2e/ahmedelgabri/ccpeek"
---

# CCPeek

Search conversations, commands and file edits across coding agents. CCPeek indexes your history in one local SQLite archive.

Works with **Claude Code, Pi, Codex CLI, OpenCode and Antigravity**.

## Quick start

```sh
brew install ahmedelgabri/tap/ccpeek
ccpeek --open
```

CCPeek finds your sessions and opens [localhost:3000](http://localhost:3000). It watches for new activity while you work.

Other options: [Download a binary](https://github.com/ahmedelgabri/ccpeek/releases/latest) · [mise](https://github.com/ahmedelgabri/ccpeek/blob/HEAD/docs/cli.md#mise) · [Nix](https://github.com/ahmedelgabri/ccpeek/blob/HEAD/docs/cli.md#nix-flakes) · [Build from source](https://github.com/ahmedelgabri/ccpeek/blob/HEAD/docs/cli.md#build-from-source) (Go 1.26+).

## Explore your history

- **Find a session.** Press **⌘K** or **Ctrl+K** and choose **Search history** to search messages, commands, file paths and artifacts.
- **Follow a change.** Open a session in **Projects**. Use **Replay** to step through prompts and tool calls, then open **Files** to inspect the diff.
- **Check usage.** Compare tokens and costs by agent, model, project or day.
