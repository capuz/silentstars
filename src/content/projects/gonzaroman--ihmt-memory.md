---
repo: "gonzaroman/IHMT-MEMORY"
name: "IHMT-MEMORY"
description: "Long-term memory for AI coding agents (Claude Code, Codex, opencode) as a tree of plain files"
readmeQualityOk: true
url: "https://github.com/gonzaroman/IHMT-MEMORY"
homepage: "https://gonzaroman.github.io/IHMT-MEMORY/"
language: "Python"
languages: ["Python"]
languagePcts: [88]
topics: ["agent-memory", "llm-memory", "long-term-memory", "ai-agent", "ai-agent-memory", "awesome", "awesome-agent-memory", "awesome-list", "memory", "memory-management"]
stars: 38
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 4
createdAt: "2026-09-30T16:14:20Z"
lastCommitAt: "2026-12-27T15:41:14Z"
lastReleaseAt: "2026-11-10T14:39:45Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 73
undervaluedScore: 35
maintainers: ["gonzaroman"]
openGraphImageUrl: "https://opengraph.githubassets.com/60f16607a1dddbf482eb3f540db546f530f5b6de1173716040fbc61854a746ce/gonzaroman/IHMT-MEMORY"
---

# IHMT — Infinite Hierarchical Memory Tree

**Long-term memory for your AI coding agents.** Tell your agent something once — a decision, how
your setup works, a correction — and it remembers it in every future session, in any project, with
any of your agents.

## What IHMT does

- **Remembers across sessions.** Decisions and their reasons, your environment, your preferences,
  people and projects, corrections. Your agent searches the memory before answering and saves what
  lasts, so you stop repeating yourself.
- **One memory for all your agents and models.** Claude Code, Codex and opencode can share the same
  memory: what one saves, the others find. Tested with models from Anthropic, OpenAI, Google and Meta.
- **Saves tokens.** Instead of pasting your notes or re-explaining context every session, the agent
  retrieves only what the question needs — typically 200–900 tokens, whether the memory holds 50
  entries or 50,000, because search walks a tree instead of reading everything.
  [Honest numbers](https://github.com/gonzaroman/IHMT-MEMORY/blob/HEAD/GUIDE.md#11-honest-numbers), including where it does *not* save.
