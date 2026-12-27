---
repo: "pedropinheiro75/stackfork"
name: "stackfork"
description: "GitOps for local environments: every branch of your app runs in its own isolated stack, from the Compose file you already have, in Docker or on the host. Git opens and closes the environments. Built for people and AI agents working in parallel."
readmeQualityOk: true
url: "https://github.com/pedropinheiro75/stackfork"
language: "Go"
languages: ["Go"]
languagePcts: [88]
topics: ["ai-agents", "claude-code", "codex", "developer-tools", "docker-compose", "git-worktree", "go", "local-development", "gitops"]
stars: 9
forks: 0
openIssues: 2
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-10-30T15:17:02Z"
lastCommitAt: "2026-12-27T10:36:38Z"
lastReleaseAt: "2026-11-07T05:16:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 56
maintainers: ["pedropinheiro75"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb88edbc8420e96aaa860c2910a6417856eb2ff1a7c449659c4914e7c84c18d2/pedropinheiro75/stackfork"
discussionCount: 0
---

# stackfork

### Your branches. Your laptop. All running at once.

Run every app you build with AI, in as many versions as you like, all at once on your own computer, with none of them getting in each other's way.

**English** · [Português](https://github.com/pedropinheiro75/stackfork/blob/HEAD/README.pt-BR.md) · [Español](https://github.com/pedropinheiro75/stackfork/blob/HEAD/README.es.md)

[What it looks like](#what-it-looks-like) · [Install](#install) · [How you use it](#how-you-use-it) · [How it works](#how-it-works) · [Agents](#work-with-coding-agents) · [Safety](#safety) · [FAQ](#faq) · [Roadmap](#roadmap) · [Docs](#docs)

**The problem.** You hand an AI agent a branch and keep working on another. Both run `docker compose up`. Same ports, same container names, same volumes, often the same database. One of you breaks the other, and the agent cannot tell.
