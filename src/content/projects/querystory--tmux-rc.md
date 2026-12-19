---
repo: "querystory/tmux-rc"
name: "tmux-rc"
description: "Watch and control whatever runs in a tmux pane — Codex, Claude Code, Gemini CLI, OpenCode, or any program that prints text — from your phone. It reads the terminal, not a vendor API."
readmeQualityOk: true
url: "https://github.com/querystory/tmux-rc"
homepage: "https://querystory.github.io/tmux-rc/"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [65, 21]
topics: ["agent-orchestration", "ai-agents", "claude-code", "codex", "developer-tools", "gemini-cli", "llm", "pwa", "remote-control", "terminal"]
stars: 7
forks: 3
openIssues: 38
closedIssues: 21
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-07-15T19:32:53Z"
lastCommitAt: "2026-12-19T16:15:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 52
maintainers: ["shapor", "doskoi", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7ae448c492b9a5abeaf43866db32f359cfead606af5f304d60946a39a88f9cb5/querystory/tmux-rc"
---

# tmux-rc

[Website & documentation](https://querystory.github.io/tmux-rc/)

Watch and control whatever runs in a tmux pane — AI coding agents like Codex, Claude
Code, Gemini CLI, OpenCode, omp and Freehand, or any other program that prints text — from your
phone. A small local service reads a `tmux` pane, figures out what's happening, and
shows a phone-native dashboard: status at a glance, alerts when an agent is blocked on
a question, tappable answers, and a snapshot timeline.

**Away for the holidays?** Your agents keep working while you are away from the laptop: a
pane that needs you notifies your phone, and you answer it with a tap. And when the machine
reboots, the app offers the fleet back: one tap rebuilds the sessions, windows and splits
you leave ticked, with Claude Code, Codex and omp agents resumed into the conversations
the `agent-history` helper recorded before the reboot ([how](#reboot-without-losing-your-fleet), [service
install](#run-it-as-a-service)).

## Quick start

**Try it in a minute,** with no clone and no model key. It needs `tmux`, `git` and
[`uv`](https://docs.astral.sh/uv/) (install lines for all three are just below):
