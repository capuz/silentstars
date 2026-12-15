---
repo: "kappke/orchard"
name: "orchard"
description: "A terminal workspace for all your repos, worktrees and Claude Code agents."
readmeQualityOk: true
url: "https://github.com/kappke/orchard"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-02T19:06:28Z"
lastCommitAt: "2026-12-15T17:00:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 50
maintainers: ["kappke", "LKTeloeken"]
openGraphImageUrl: "https://opengraph.githubassets.com/b84ec70a6fa413011cfd9e51bf090bd9fe4fe9b35a186527385f93755709e4a8/kappke/orchard"
---

# orchard

**A terminal workspace for all your repos, worktrees and Claude Code agents.**

orchard turns one terminal into a workspace for everything under `~/projects`. Every repo and worktree gets its own tmux session, ready with Claude, a shell and your editor, and one keystroke takes you to any of them. Around your work sit:

- **Sessions and repos** on the left, with live Claude status: working, waiting on you, or idle
- **Pull requests and listening ports** in the sidebar, for the session you're in and every session it spawned
- **Agents that delegate:** Claude can split a task into new worktrees, message them, and get reports back, all nested under the session that started it

`●` Claude working · `!` Claude waiting for you · `○` session open, idle · blank = no session

`✉2` messages waiting to be delivered · `↳api` session spawned by `api` · repos with a live session always show, even when not picked
