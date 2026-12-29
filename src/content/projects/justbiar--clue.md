---
repo: "justbiar/clue"
name: "clue"
description: "See, edit and wire the Markdown files your Claude agents read. A live map for CLAUDE.md, AGENTS.md and rules. Local, native macOS, zero dependencies."
readmeQualityOk: true
url: "https://github.com/justbiar/clue"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [84]
topics: ["agents-md", "ai-agents", "claude", "claude-code", "claude-md", "developer-tools", "macos", "markdown", "nodejs", "swift"]
stars: 22
forks: 6
openIssues: 22
closedIssues: 7
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-12-28T11:17:48Z"
lastCommitAt: "2026-12-29T13:40:39Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 85
undervaluedScore: 27
maintainers: ["justbiar", "ernre", "yunusbuber"]
openGraphImageUrl: "https://opengraph.githubassets.com/c2abadc726ff2a37946db7dd1f758a0149880495ba567d76da78e07836cac14b/justbiar/clue"
---

# Clue

**See what your Claude agents know. Then change it.**

One live map of every Markdown file your agents read. On macOS, Linux and Windows.

```bash
npx github:justbiar/clue
```

[Install](#install) · [Features](#what-you-can-do) · [Privacy](#privacy) · [Contribute](#contribute) · [Türkçe](https://github.com/justbiar/clue/blob/HEAD/README.tr.md)

## Why

It starts with one `CLAUDE.md`. Then come `AGENTS.md`, rules, notes and a memory folder. A few weeks later nobody can say:

- which files Claude loads when a session starts
- which ones it opens only when it needs them
- which ones no rule mentions at all

Clue shows all three and lets you change the answer by dragging a file. The name comes from *clew*, the ball of thread that led Theseus out of the labyrinth.

## What you can do

### See what is where

Every folder that contains Markdown is an agent. The Overview shows what each one loads, and points out trouble: agents that start without rules, broken links, files over the line limit you set.
