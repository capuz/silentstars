---
repo: "yeahdongcn/tmux-codex-auto-continue"
name: "tmux-codex-auto-continue"
description: "Safely resumes interrupted Codex CLI turns and selected retry/wait states from tmux."
readmeQualityOk: true
url: "https://github.com/yeahdongcn/tmux-codex-auto-continue"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["automation", "codex", "openai", "terminal", "tmux", "codex-cli", "openai-codex", "tmux-plugin"]
stars: 10
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-21T02:56:17Z"
lastCommitAt: "2026-12-17T05:24:27Z"
lastReleaseAt: "2026-07-23T09:56:05Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 12
maintainers: ["yeahdongcn", "Elon-yf"]
openGraphImageUrl: "https://opengraph.githubassets.com/59808f0220839a1cc03202234d294a1cfb356acd595af8d6d7c62511ec0c79d4/yeahdongcn/tmux-codex-auto-continue"
---

# tmux-codex-auto-continue

An unofficial Linux tmux watcher that recovers interrupted Codex CLI turns,
selected retry states, and Codex's **Keep waiting** safety-buffering choice.

For [agy recovery](#optional-agy-recovery), this checkout also provides an
independent watcher with its own tmux option and installer.

The Codex watcher monitors verified Codex panes and submits a guarded recovery command with
a real Enter when the evidence is strong enough. Ordinary interrupted turns use
`Continue`; a retry-limited recoverable Goal uses `/goal resume`, while every
other current 429 uses `Continue`. It never creates, renames, restarts, closes,
or kills a tmux session or pane; it only injects documented input into an
already-running Codex pane.
