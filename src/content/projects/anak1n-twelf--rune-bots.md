---
repo: "anak1n-twelf/rune-bots"
name: "rune-bots"
description: "Persistent bots for OpenCode Rune: one chat, invisible memory, routines and animated avatars."
readmeQualityOk: true
url: "https://github.com/anak1n-twelf/rune-bots"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [98]
topics: ["ai", "luau", "opencode", "plugin", "rune"]
stars: 32
forks: 7
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-12-02T03:03:10Z"
lastCommitAt: "2026-12-19T16:45:33Z"
lastReleaseAt: "2026-12-09T03:52:15Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 43
maintainers: ["anak1n-twelf", "rh0kzy", "Thiago-P05"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3c566da9edb48ec622ec6091216d12130feb1427948934845691d69caad5cba/anak1n-twelf/rune-bots"
---

# Rune Bots

**Persistent teammates for OpenCode Rune: a face, one continuous chat, quiet memory, routines and animated avatars.**

[Feature tour](#feature-tour) · [Install](#install) · [Install with an agent](#install-with-an-agent) · [Updating](#updating) · [Repository](#repository-layout) · [Docs](#project-docs) · [Español](https://github.com/anak1n-twelf/rune-bots/blob/HEAD/bots/README.es.md)

Bots turns OpenCode agents into persistent teammates. Each bot is still an OpenCode agent, with its own session,
skills and permissions; the plugin gives it a name, an animated avatar, one continuous chat, a place in the sidebar,
a memory and scheduled routines. It is a thin layer: no second agent runtime, no second scheduler, no database.

- **No second runtime.** Bots are agents, chats are sessions, routines are OpenCode Automations.
- **No second dashboard.** The chat lives in the main view; the panel is native Settings.
- **Quiet memory.** The bot learns from you without announcing it. The chat view does not render the hidden HTML
  marker; the transcript still contains it. See [Privacy](https://github.com/anak1n-twelf/rune-bots/blob/HEAD/bots/PRIVACY.md).
