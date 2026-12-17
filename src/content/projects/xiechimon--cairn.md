---
repo: "xiechimon/cairn"
name: "cairn"
description: "Self-hosted, open-source multi-agent workspace. You write the tickets, agents build them on your machines, you gate what merges."
readmeQualityOk: true
url: "https://github.com/xiechimon/cairn"
homepage: "https://cairn.xmon.me"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
topics: ["agent", "ai-agents", "hono", "kanban", "mcp", "react", "self-hosted", "sqlite", "task-management", "typescript"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1705
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-09-08T10:19:18Z"
lastCommitAt: "2026-12-17T11:16:57Z"
lastReleaseAt: "2026-11-16T14:13:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 65
maintainers: ["xiechimon", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1361226985/c01f69ce-84fa-444f-a610-28ef27b8a673"
discussionCount: 1
---

Cairn runs your coding agents on your own machines, with your own subscriptions, and works to make them better at your work over time. Today it remembers what you correct, turns a mistake that repeats into a check in your repo, and carries a failed run's lessons into the retry. You tell one Coordinator what you want; it opens a thread for each piece of work and comes back when a decision is yours.

## What you get

- **It remembers your corrections.** A correction worth keeping becomes memory the Coordinator brings back when it matters, and a failed run writes its lessons into the next attempt. 
- **A mistake you correct twice becomes a check.** The second time you correct the same thing, the Coordinator points at the saved rule and offers to add a repository check as a task. It never installs one unasked. 
- **Research, then build.** Before it changes anything, a thread reads how strong open-source projects solved the problem, then decides the details itself. 
- **Your machines, your subscriptions.** One Runner per machine runs threads in their own git worktree, on your ChatGPT / Codex subscription, Claude Code, or an API key.
