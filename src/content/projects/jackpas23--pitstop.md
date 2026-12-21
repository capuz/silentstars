---
repo: "jackpas23/pitstop"
name: "pitstop"
description: "Claude Code plugin and CLI for long-running tasks. Pitstop is a /compact alternative with local checkpoints, automatic continuation across context windows and a task queue that starts each job fresh."
readmeQualityOk: true
url: "https://github.com/jackpas23/pitstop"
homepage: "https://jackpas23.github.io/pitstop/"
language: "Python"
languages: ["Python"]
languagePcts: [86]
topics: ["ai-agents", "claude-code", "context-management", "context-window", "task-queue", "tmux", "anthropic", "auto-compact", "claude", "context-compaction"]
stars: 2
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-12-17T18:06:16Z"
lastCommitAt: "2026-12-19T02:53:26Z"
lastReleaseAt: "2026-12-18T23:55:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 63
maintainers: ["jackpas23"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1501043348/9025e399-1c74-4e24-ad99-3f3bd9bd655b"
discussionCount: 2
promoted: true
postedAt: "2026-12-19T00:29:55.090Z"
---

# Pitstop for Claude Code

**Keep Claude working when the context window fills.** Give `pitstop focus` one goal. It saves progress and continues from a checkpoint in a fresh session, skipping the wait for a summary at that switch.

For everyday chats, the **Claude Code plugin** offers a [`/compact` alternative](https://jackpas23.github.io/pitstop/claude-code-compact.html). For independent work, the **task queue** gives each job fresh context and keeps the answers on disk.

[<img src="https://raw.githubusercontent.com/jackpas23/pitstop/HEAD/assets/demo.gif" width="1080" alt="Pitstop for Claude Code keeps a corrected shipment total across a context switch, then queues quotes, meeting notes, receipts, translation, email and code review.">](https://jackpas23.github.io/pitstop/claude-code-long-tasks.html)
