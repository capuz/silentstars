---
repo: "allwinlucious/litterbox"
name: "litterbox"
description: "Tab status, helper panes, workflow tabs and teammate splits for coding agents in kitty: Claude Code, Codex, Cursor CLI, Antigravity."
readmeQualityOk: true
url: "https://github.com/allwinlucious/litterbox"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [52, 47]
topics: ["antigravity", "claude-code", "codex", "coding-agents", "cursor", "hooks", "kitty", "terminal"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-17T00:07:08Z"
lastCommitAt: "2026-12-21T11:01:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 33
maintainers: ["allwinlucious"]
openGraphImageUrl: "https://opengraph.githubassets.com/94799a86b942ed4843bfbfb2854ba5a89dfbebb0d456916da6f61229cdcec135/allwinlucious/litterbox"
---

# litterbox

**Your coding agents, house-trained for [kitty](https://sw.kovidgoyal.net/kitty/).**

Tab status, helper panes, workflow tabs and teammate splits for
Claude Code, Codex, Cursor CLI, Antigravity and OpenCode, without giving up your focus.

[Install](#install) · [Features](#features) · [Agents](#supported-agents) · [Stage tabs](#stage-tabs) · [How it works](#how-it-works) · [FAQ](#faq)

---

## Why

Running several coding agents in one terminal gets messy fast. You can't tell which one is waiting on you, helpers steal your focus, and every tool invents its own way to show output. [cmux](https://github.com/manaflow-ai/cmux) solved this by building a new terminal. **litterbox does it inside the terminal you already use:** kitty has the window, tab and remote-control features it needs, so litterbox connects them to your agents through each agent's own hooks.
