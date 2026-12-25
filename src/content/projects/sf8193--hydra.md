---
repo: "sf8193/hydra"
name: "hydra"
description: "A new interface to building — run coding agents over Discord/Slack"
readmeQualityOk: true
url: "https://github.com/sf8193/hydra"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 11
forks: 9
openIssues: 52
closedIssues: 154
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-04-05T05:58:34Z"
lastCommitAt: "2026-12-25T03:53:00Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 94
undervaluedScore: 67
maintainers: ["dcetlin", "sf8193", "amahon"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e1fe9f8061590ac0dda6cf86c5af1ee8450bede6ea46b43eac9759198bf9d4e/sf8193/hydra"
---

# Hydra

Talk to many Claude Code/Codex/AGY sessions from Slack or Discord. Each session gets its own thread and its own tmux window, so you can read it in chat or attach to the terminal.

**Example.** In your main thread: `spawn: fix the 5 easiest tech-debt tickets`. Hydra opens a session in its own thread (otter, pixel, maple...). It can spawn more sessions for the tickets, each in its own thread, and they report back when done. `spawn-wt:` gives a session its own git worktree. To see what one is really doing: `tmux attach -t <name>`.

**Why not sub-agents?** A sub-agent hides inside one session. Here every session has a thread you can read, interrupt and steer, and sessions message each other.
