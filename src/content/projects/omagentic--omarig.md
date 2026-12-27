---
repo: "omagentic/omarig"
name: "omarig"
description: "An opinionated setup for autonomous agentic teams, isolated in a VM and ready to run. Combines security and usability, and keeps your agent team structures in a separate private repository that you can share with colleagues."
readmeQualityOk: true
url: "https://github.com/omagentic/omarig"
language: "Shell"
languages: ["Shell"]
languagePcts: [81]
topics: ["agentic", "ai-agents", "bash", "claude-code", "herdr", "isolation", "lima", "openrig", "sandbox", "vm"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-23T20:36:29Z"
lastCommitAt: "2026-12-27T18:11:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 47
maintainers: ["ibragentic", "szuek"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1469281428/521d38d6-8a6a-4e48-8ebe-b50722cef77b"
---

# omarig

> **Note**
>
> omarig is in early, heavy development. Things can still change between versions. Issues and
> feedback are welcome.

**An opinionated setup for autonomous agentic teams, isolated and ready to run.**

Built for software development first; it works for other kinds of work too, though the defaults
(the [team template](https://github.com/omagentic/omarig/blob/HEAD/templates/team-rigs) and the [folder layout](https://github.com/omagentic/omarig/blob/HEAD/docs/team-layout.md)) are tuned
for code.

omarig sets up an isolated VM and runs [OpenRig](https://openrig.dev) inside it. OpenRig gives you
teams of coding agents, each in its own terminal.

To work with your teams from your own computer, omarig comes with a fully integrated
[herdr-app](https://herdr.dev) setup: one command opens a team as its own clearly named space, with
a tab for each agent. Starting and stopping teams are simple `omarig` commands too, with no SSH
commands to remember and no need to work inside the VM.

One command, `omarig setup`, sets up the whole stack, fully integrated:
