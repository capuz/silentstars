---
repo: "miantiao-me/ada"
name: "ada"
description: "Headless Agent for ADEs, shells, and CI. One Go binary with a CLI and native Agent Client Protocol (ACP) support."
readmeQualityOk: true
url: "https://github.com/miantiao-me/ada"
homepage: "https://ada.agi.li"
language: "Go"
languages: ["Go"]
languagePcts: [80]
topics: ["acp", "agent-client-protocol", "ai-agent", "ci", "cli", "developer-tools", "go", "headless", "mcp", "agent"]
stars: 378
forks: 69
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2023-11-22T08:05:08Z"
lastCommitAt: "2026-12-29T08:03:45Z"
lastReleaseAt: "2026-12-27T08:22:30Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 38
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/8c36a3683384cc5048f75ad9dfb15f8bd765807cd672e9b3b0605dbe64910e7c/miantiao-me/ada"
---

[Ada](https://ada.agi.li) is a headless agent for your terminal, editor and CI. Ask it to trace a bug, compare documents or run tests. You choose the model, tools and permissions.

## Install

### Package managers

[Homebrew](https://github.com/miantiao-me/ada/blob/HEAD/docs/getting-started.md#homebrew) for macOS (Apple silicon) and Linux

```sh
brew install ada
```

Use `npx ada` with Node.js 22+ or install via [npm](https://github.com/miantiao-me/ada/blob/HEAD/docs/getting-started.md#npm) or [mise](https://github.com/miantiao-me/ada/blob/HEAD/docs/getting-started.md#mise). Check your installation with `ada --version`.

### Standalone binary

macOS (Apple silicon) and Linux

```sh
curl -fsSL https://ada.agi.li/install.sh | sh
```

Windows PowerShell

```powershell
irm https://ada.agi.li/install.ps1 | iex
```

## Run your first task

Set `DEEPSEEK_API_KEY` for the default model, or sign in with `ada login codex` (ChatGPT), `ada login grok` or [`ada login magpie`](https://github.com/miantiao-me/ada/blob/HEAD/docs/providers.md#magpie). If the default model has no credentials, choose a model when prompted. You can also run `ada models` and use `-m provider/model` for one task.
