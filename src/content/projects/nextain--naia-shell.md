---
repo: "nextain/naia-shell"
name: "naia-shell"
description: "Open-source Visual Agent Shell and local AI workspace — Character Cards to .nva/.naia avatars (no 3D rigging), browser WebLLM, plus naia-bridge and MCP to give any AI agent a face and voice."
readmeQualityOk: true
url: "https://github.com/nextain/naia-shell"
homepage: "https://www.naia.land"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [77]
topics: ["ai-agents", "linux-app", "os", "ai-agent", "ai-avatar", "ai-companion", "ai-vtuber", "character-card", "local-llm", "mcp"]
stars: 17
forks: 8
openIssues: 416
closedIssues: 268
watchers: 0
contributors: 8
recentReleases: 0
createdAt: "2026-02-15T10:07:58Z"
lastCommitAt: "2026-12-17T11:28:18Z"
lastReleaseAt: "2026-03-05T12:40:34Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 84
undervaluedScore: 59
maintainers: ["codex-worker"]
openGraphImageUrl: "https://opengraph.githubassets.com/5d166020117118c53a969817bdc39cd0da5d4b9313b6d7366b8c71452e8d3478/nextain/naia-shell"
---

**English** | [한국어](https://github.com/nextain/naia-shell/blob/HEAD/READMES/README.ko.md)

# naia-shell — Open-Source Visual Agent Shell

*Not just a talking avatar — an open-source Visual Agent Shell and local-first
workspace. Turn any Character Card into a living `.nva` avatar without 3D
rigging, run local WebLLM in your browser, work on real files, slides, and web
pages, or give your own AI agent (Claude Code, Codex, OpenCode, Antigravity,
OpenClaw, Hermes, or any local OpenAI-compatible LLM) a face and voice via
`naia-bridge` and `naia-mcp`.*

The Tauri/Rust native shell draws the chat UI, voice, and avatar, and spawns
the "brain" ([naia-agent](https://github.com/nextain/naia-agent)) behind it
over gRPC. The app core is rebuilt on a hexagonal architecture, and this repo
is the flagship public surface of the Naia Visual Agent stack.
