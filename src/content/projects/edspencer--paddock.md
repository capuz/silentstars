---
repo: "edspencer/paddock"
name: "paddock"
description: "Self-hosted web UI for Claude Code. Persistent, resumable chats on your own server — fork, rewind, and reach them from any browser."
readmeQualityOk: true
url: "https://github.com/edspencer/paddock"
homepage: "https://paddock.edspencer.net"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["ai-agents", "claude", "claude-code", "mcp", "self-hosted", "typescript"]
stars: 11
forks: 3
openIssues: 73
closedIssues: 314
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-21T04:04:55Z"
lastCommitAt: "2026-12-29T17:48:45Z"
lastReleaseAt: "2026-07-06T20:47:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 55
maintainers: ["github-actions[bot]", "edspencer", "squid-lee"]
openGraphImageUrl: "https://opengraph.githubassets.com/13f5826804b2eeb0452b291241d464fb3db675e4e307e5cd9a36426c90ea6998/edspencer/paddock"
---

Persistent, resumable Claude Code sessions with a web UI — from your desk or your phone.

---

## Why Paddock

**Paddock** is a project-first launchpad for [herdctl](https://github.com/edspencer/herdctl).
It turns Claude Code into something you run on a server and reach from a browser:
long-lived chats, grouped by project, that persist and resume — instead of a
laptop full of terminal tabs you can't get back to from your phone.

A **project** is a directory plus a `project.yaml`. Paddock runs **Claude Code**
in that directory, and the project *is* the collection of chats you start there —
each one a Claude Code session, persisted on disk and resumable across reloads,
reconnects, and devices — together with per-project settings and an `OVERVIEW.md`
and `CHANGELOG.md` that a post-turn sweeper keeps current out of band. There are
two kinds:

- **Notebook** — a directory in your data repo for planning, notes, and light work.
- **Repo-backed** — an external git repo cloned as the project's working directory,
  so the repo's own `CLAUDE.md`, branches, and PR flow apply. The natural unit for
  doing real engineering.
