---
repo: "AraneaDev/timestamps"
name: "timestamps"
description: "Time awareness for coding agents, in Claude Code and Codex: timestamps and turn durations on screen, timing notes the agent receives, per-project command durations and session history."
readmeQualityOk: true
url: "https://github.com/AraneaDev/timestamps"
homepage: "https://aranea.dev/tools/timestamps"
language: "Shell"
languages: ["Shell"]
languagePcts: [77]
topics: ["anthropic", "bash", "claude", "claude-code", "claude-code-plugin", "developer-tools", "hooks", "productivity", "shell", "timestamps"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-19T07:59:51Z"
lastCommitAt: "2026-12-14T19:50:11Z"
lastReleaseAt: "2026-08-27T14:45:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 43
maintainers: ["AraneaDev"]
openGraphImageUrl: "https://opengraph.githubassets.com/bb335338779802da6a5f0cfbcfc0a2b909133d942b6e7e60a266990a33b47e66/AraneaDev/timestamps"
---

# Timestamps

**Find the command that kept you waiting.**

[Install](#install) · [Documentation](https://araneadev.github.io/timestamps/) · [Tool page](https://aranea.dev/tools/timestamps)

Timestamps shows how long you waited for a reply and which commands took the most time. The Claude Code panel separates time spent waiting from time away between prompts.

## Install

Both clients require bash and jq. Start a new session after installing.

### Claude Code

Install from the Aranea marketplace:

```sh
claude plugin marketplace add https://github.com/AraneaDev/aranea-marketplace
claude plugin install timestamps@aranea
```

### Codex

```sh
codex plugin marketplace add AraneaDev/timestamps
codex plugin add timestamps@aranea
```

Review the hooks when prompted. Codex receives timing notes and records reports. The panel and message timestamps require Claude Code.

## Inspect a slow turn

In Claude Code, press Ctrl+X then Tab to select the panel. Choose a turn with `j` or `k` and press `o` to inspect its commands.

[Panel guide](https://araneadev.github.io/timestamps/panel.html) · [Reports](https://araneadev.github.io/timestamps/reports.html)
