---
repo: "aerth/orchard-tui"
name: "orchard-tui"
description: "Orchard TUI • Agent Harness • Provider Agnostic • Made for Local LLM • Bring your own tools (scripts!) • /v1/chat/completions"
readmeQualityOk: true
url: "https://github.com/aerth/orchard-tui"
homepage: "https://github.com/aerth/orchard-tui"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["agent", "ai", "lightweight", "orchard-ai", "ai-agent", "ai-agents", "harness", "harness-ai", "orchestration"]
stars: 5
forks: 0
openIssues: 3
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-07T14:51:22Z"
lastCommitAt: "2026-12-29T13:42:23Z"
lastReleaseAt: "2026-12-13T18:29:39Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 60
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/28028af29bfcebe4ff5ba31c077aeb34b05c3349168758554b60c1ccf2e0e382/aerth/orchard-tui"
---

# Orchard-TUI (BETA)

This is the official terminal interface for [Orchard AI Agent](https://github.com/aerth/orchard), complete with dynamic tools and persistence.

Markdown is nicely "rendered" to the terminal window, this can be toggled (for copying to clipboard) with "shift+tab".

From the chat, you can use `/help` to see the latest manual pages.

Before running, `LLM_HOST`, `LLM_MODEL` environment variables are required, and you likely need `LLM_API_KEY`. Use `~/.config/orchard/env` file to set these variables.

_**DO NOT FORGET** to clone [orchard-tools](https://github.com/aerth/orchard-tools) so you have some basic tools to get started. The orchard-tools repository contains tools for basic agentic use: reading and editing files, using sub-agents, searching the web, and more._

Has built-in bash tool by default, use `--no-bash` (or `-perm read`) to disable it.
