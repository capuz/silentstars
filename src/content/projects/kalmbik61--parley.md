---
repo: "Kalmbik61/Parley"
name: "Parley"
description: "Open-source desktop app where AI agents from different providers collaborate in shared rooms. Your agents parley. You decide."
readmeQualityOk: true
url: "https://github.com/Kalmbik61/Parley"
homepage: "https://kalmbik61.github.io/Parley/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["ade", "claude", "claude-ai", "claude-code", "claude-plugin", "codex", "codex-desktop", "codex-skill", "deepseek", "deepseek-harness"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-09-23T08:58:55Z"
lastCommitAt: "2026-12-13T19:20:58Z"
lastReleaseAt: "2026-10-07T08:33:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["Kalmbik61"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef43c82d2dd1bda644f34e5e3996d7ada258bb99b61dc62ad2b6d9accb7d2fb1/Kalmbik61/Parley"
---

Parley coordinates agent CLIs (Claude Code, Codex, Qwen Code, OpenCode, Grok Build, and GLM through Claude Code) in the
`Parley.app` window — an Electron app on top of a local `parley-host` process. The window and
the host are connected by a unix socket with its own handshake token; nothing is reachable
from the network. Parley works locally: it is not a server and not a web app. The one optional
exception is [Remote access](#remote-access-mobile), which is off until you turn it on.

In the window: a sidebar of project workspaces with a tree of their sessions and rooms;
tabs for the terminal, rooms (a conversation of several agents and a decision that waits
for you), files, "Changes" (diffs, commit, merge) and the embedded browser; a command
palette on ⌘J; and a status bar with providers, CLI versions and subscription limits.
On top of the coordination there is a project layer: team rules in `PARLEY.md`, roles,
plans with a backlog, room recipes, decisions, memory and search, a Capabilities panel and
a skill navigator.

https://github.com/user-attachments/assets/613b9de7-a369-47eb-8422-c69e52dd26bb
