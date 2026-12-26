---
repo: "antctl/antctl"
name: "antctl"
description: "Run your coding agents as one team: Claude Code, Codex, Antigravity and OpenCode, on the subscriptions you already pay for."
readmeQualityOk: true
url: "https://github.com/antctl/antctl"
homepage: "https://antctl.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["agent-orchestration", "ai-agents", "claude-code", "cli", "codex", "developer-tools", "antigravity", "opencode"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-21T09:58:01Z"
lastCommitAt: "2026-12-26T20:38:18Z"
lastReleaseAt: "2026-12-24T10:04:53Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 54
maintainers: []
openGraphImageUrl: "https://repository-images.githubusercontent.com/1505447578/a923f376-4155-4943-a038-ce5111463608"
discussionCount: 0
---

You ask for work in plain words, in the agent session you already use. antctl gives each part to an agent, runs it on the agent tools you have logged in to, and shows you all of it in one tree. Every run, answer and change is recorded in a local ledger on your machine.

antctl has no chat of its own. Your agent session is where you ask, and the antctl UI is where you watch.

## Requirements

- Node 24 or newer.
- At least one agent tool installed and logged in: Claude Code, Codex, Antigravity CLI or OpenCode.
- Windows is the main platform. Linux works (it is checked on Node 24 and 26 in Docker). macOS works too: people run it on their Macs, but it is not checked automatically yet; reports are welcome.

## Install

```sh
npm i -g antctl
```

## First run

```sh
antctl doctor
```

`doctor` checks your agent tools (installed, logged in, which models) and your machine. The first antctl command sets up a folder of your own at `~/.antctl`; your projects are not touched.

Then open the UI:

```sh
antctl
```

Open the UI in a terminal window of its own, for example a second PowerShell window, next to the agent session you work in. The UI is for watching. Closing it stops nothing.
