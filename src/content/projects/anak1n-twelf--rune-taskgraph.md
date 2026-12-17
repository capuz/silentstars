---
repo: "anak1n-twelf/rune-taskgraph"
name: "rune-taskgraph"
description: "The live subagent hierarchy of an OpenCode Rune session, as a tree or a card graph."
readmeQualityOk: true
url: "https://github.com/anak1n-twelf/rune-taskgraph"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
stars: 14
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-03T17:08:56Z"
lastCommitAt: "2026-12-17T22:59:00Z"
lastReleaseAt: "2026-12-17T22:59:22Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 25
maintainers: ["anak1n-twelf"]
openGraphImageUrl: "https://opengraph.githubassets.com/20cc021d4759b0c40a7699451f1e9bd3b904fc774f78b244f22eb1e73cc4f112/anak1n-twelf/rune-taskgraph"
---

# Task Graph

**See what the agent is doing: the live subagent hierarchy of the session on screen, as a tree or a card graph.**

[Feature tour](#feature-tour) · [Install](#install) · [Install with an agent](#install-with-an-agent) · [Updating](#updating) · [Repository](#repository-layout) · [Docs](#project-docs) · [Español](https://github.com/anak1n-twelf/rune-taskgraph/blob/HEAD/taskgraph/README.es.md)

A session that spawns subagents becomes a tree you cannot see: the main agent hands work to two or three others, they
hand it on, and the transcript only shows the calls. Task graph draws that tree, live, from the session the tab is
already showing.

It is a view, not a second runtime: no task queue, no extra agent, no database. The graph is built from the messages and
tool calls the OpenCode server already has, so what you see is what happened.

- **Live.** Nodes appear when a subagent starts, change state while it works and settle when it ends.
- **Two readings.** A tree for the shape of the work; a card graph for the content of each task.
- **Nothing to configure.** It follows the session in front of you, including a second window with its own session.
