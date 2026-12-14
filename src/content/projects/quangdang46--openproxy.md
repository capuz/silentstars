---
repo: "quangdang46/openproxy"
name: "openproxy"
description: "Smart AI proxy router that connects Claude Code, Cursor, Codex, Copilot, and 50+ coding tools to 40+ AI providers with 100+ models. Saves 20-40% tokens via RTK compression, auto-fallback from subscription to cheap to free providers, multi-account round-robin, and a local dashboard."
readmeQualityOk: true
url: "https://github.com/quangdang46/openproxy"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["ai-agents", "ai-providers", "ai-router", "api-gateway", "claude-code", "cli-tools", "codex", "copilot", "cursor", "developer-tools"]
stars: 34
forks: 7
openIssues: 2
closedIssues: 223
watchers: 0
contributors: 67
recentReleases: 6
createdAt: "2026-05-08T05:22:41Z"
lastCommitAt: "2026-12-14T09:50:38Z"
lastReleaseAt: "2026-10-01T06:06:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 51
maintainers: ["quangdang46", "PabloRaka"]
openGraphImageUrl: "https://opengraph.githubassets.com/42f52ce8ebfd7b09d29a761f6453dc77585362392bc562065a9f6d7a89bbe9d6/quangdang46/openproxy"
---

# OpenProxy

OpenProxy is a local AI gateway + dashboard: an
OpenAI/Anthropic/Gemini-compatible API (`/v1`, `/v1beta`) fronting
many providers, with a web dashboard for providers, combos, API
keys, usage, OAuth/web-login accounts, and CLI-tool configuration.

The backend is Rust (`crates/`, binary `openproxy-server`); the
dashboard is a static Astro app (`web/`) served by the same binary
on one port. No Node.js runtime and no N-API dependency are needed
to run the product.
