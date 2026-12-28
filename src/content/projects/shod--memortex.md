---
repo: "shod/memortex"
name: "memortex"
description: "Local second brain for AI agents"
readmeQualityOk: true
url: "https://github.com/shod/memortex"
language: "Go"
languages: ["Go"]
languagePcts: [98]
stars: 6
forks: 0
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-21T21:36:06Z"
lastCommitAt: "2026-12-28T16:14:30Z"
lastReleaseAt: "2026-12-27T11:59:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 9
maintainers: ["shod"]
openGraphImageUrl: "https://opengraph.githubassets.com/6d23a2ef042abd2791b9ca1f73cca3e1b52e7eac79c9eb331bea3bf7f7496887/shod/memortex"
---

# memortex

Local memory for AI coding agents that builds itself.

> **AI agent?** Read the [install guide for AI agents](https://github.com/shod/memortex/blob/main/docs/agent-install.md)
> first. It has the facts for a review, the questions to ask your user and ready config files.

A background daemon reads your Claude Code and Codex sessions, turns them into short search cards
with a cheap LLM, and serves them to any agent over MCP. You do not write notes, and the
agent does not have to remember to save anything. Secrets are masked before they reach
the database or the LLM.

## Why

Each new agent session starts from zero. The agent does not know your projects, your past
decisions or the bugs you already fixed. Claude Code also deletes old session files after
30 days, so this history is lost.

memortex keeps that history and makes it searchable:
