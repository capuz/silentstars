---
repo: "MasihMoafi/Elpis"
name: "Elpis"
description: "An open-source coding agent workspace for Linux, built on OpenAI Codex. Choose context file by file, give each agent its own Git worktree, and trace a change from the workflow board to the chat that produced it. Desktop and terminal share one history."
readmeQualityOk: true
url: "https://github.com/MasihMoafi/Elpis"
homepage: "https://elpis.masihmoafi.com/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [79, 20]
topics: ["ai-agents", "mcp", "rag", "rust", "tui", "agentic-coding", "cli", "codex", "token-optimization", "coding-assistant"]
stars: 58
forks: 3
openIssues: 4
closedIssues: 9
watchers: 3
contributors: 5
recentReleases: 7
createdAt: "2025-08-04T09:50:32Z"
lastCommitAt: "2026-12-31T18:12:28Z"
lastReleaseAt: "2026-12-28T07:49:42Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 57
maintainers: ["MasihMoafi", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/bf8554ffb251795d54af807cfe0a678d954fe023a45f5ec19a35cffc657629db/MasihMoafi/Elpis"
promoted: true
---

# Elpis

**Run coding agents in parallel. Read their messages in [Map](#map).**

[**Download for Linux**](https://github.com/MasihMoafi/Elpis/releases/tag/v0.5.5) · [**Quick start**](#quick-start)

**Ada** · Did both examples pass?<br>
**Lin** · The first passed. The second needs `sample.csv`.

[Project overview](https://elpis.masihmoafi.com) · [Context Ledger](https://elpis.masihmoafi.com/#context) · [Core features](#core-features) · [Compare with Codex](#elpis-vs-codex)

Elpis is an open-source fork of [OpenAI Codex](https://github.com/openai/codex). Its desktop and terminal share one Rust engine and a local chat history. Choose what goes into the next request, give each writer its own worktree and retry just the step that failed.

## Demo

**In the terminal**, follow a search from the first tool call to the final answer. Watch how much context remains after Elpis shortens a long result.

**On the desktop**, the coordinator, Mother, turns a request into a team. Edit the plan, switch between the flat and isometric views, then watch each agent’s work go through review.
