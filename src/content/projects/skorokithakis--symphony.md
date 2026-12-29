---
repo: "skorokithakis/symphony"
name: "symphony"
description: "A self-hosted web UI that runs your coding agent on tickets, in a sandbox, on your own machine."
readmeQualityOk: true
url: "https://github.com/skorokithakis/symphony"
homepage: "https://symphony.stavros.io"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [61, 29]
stars: 77
forks: 6
openIssues: 0
closedIssues: 5
watchers: 1
contributors: 3
recentReleases: 3
createdAt: "2026-05-12T19:40:23Z"
lastCommitAt: "2026-12-29T12:00:37Z"
lastReleaseAt: "2026-11-27T09:05:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 46
maintainers: ["skorokithakis"]
openGraphImageUrl: "https://opengraph.githubassets.com/7523f3c41f594c76d89e4a8b8de46c3aa74d215b95eb3d89456af7a1ffb14e2a/skorokithakis/symphony"
---

# Symphony

**A self-hosted web UI that runs your coding agent on tickets, in a sandbox,
on your own machine.**

Write a ticket, press Start, and walk away. Symphony clones the repository,
runs [OpenCode](https://opencode.ai/), OMP, pi or Claude Code on it inside a
[bubblewrap](https://github.com/containers/bubblewrap) sandbox, and posts the
agent's reply on the ticket. Answer when you have a moment, from your desk or
your phone, and the agent continues the same session. Several tickets run at
the same time, so you can keep planning while the agents work.

It is one small Python daemon. There is no database server, no account and no
cloud service: the daemon keeps its state in one SQLite file in a directory you
choose, and the agent is the CLI you already use, with the login it already
has.

For a quick tour with more screenshots, see
[symphony.stavros.io](https://symphony.stavros.io).
