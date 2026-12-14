---
repo: "RegiByte/the-tower"
name: "the-tower"
description: "A local-first HQ for many Claude Code sessions: one live system, disposable renderers. Extensible."
readmeQualityOk: true
url: "https://github.com/RegiByte/the-tower"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [84]
stars: 16
forks: 11
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-10-08T16:43:52Z"
lastCommitAt: "2026-12-14T19:53:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 100
undervaluedScore: 56
maintainers: ["RegiByte", "CarlosBonetti", "GlaucoNeves"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9fa7f2cedecfdc4f4ee33cd5e4fc42f8ff7d5992956f4ddf63e6e7d2a3740d4/RegiByte/the-tower"
discussionCount: 0
---

# The tower

**An HQ for running many Claude Code sessions at once, on your own machine.** Every session is the full Claude Code
terminal in a real PTY, kept alive by a small host process and recorded to a log. Everything you see is derived from
those logs, so the presentation is swappable: three views ship with it, and you can write your own without losing a
single capability. Claude Code is the default runtime and the one the tower is built around; [opencode](https://opencode.ai)
and [Codex](https://github.com/openai/codex) can run beside it as optional runtimes, for workers on any model opencode
supports or on OpenAI's models through your own Codex login.

The tower is for the moment one Claude Code session stops being enough: a few features in flight, a reviewer or two,
something that runs every night. Instead of a stack of terminal tabs you have a building. Each **project** is a
**floor**; each session on it is a **worker** with a **callsign** (`HOLMES-42`) it keeps for good, across
resumes. You see at a glance who is working, who is done and who is waiting on you, and you go to them in order.

Local only: no accounts, no external services. macOS, or Windows through WSL 2.
