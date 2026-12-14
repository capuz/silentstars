---
repo: "mmhorda/eclipse"
name: "eclipse"
description: "Self-hosted personal AI agent in Rust: a full-screen TUI, a loopback dashboard with its own terminal, and a gateway. Any OpenAI-compatible model, approvals, a sandboxed shell, skills, plugins and MCP, sessions with search and compaction, one-command upgrades."
readmeQualityOk: true
url: "https://github.com/mmhorda/eclipse"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["ai-agent", "cli", "llm", "local-first", "openai-compatible", "rust", "self-hosted", "tui", "ai-assistant", "mcp"]
stars: 5
forks: 1
openIssues: 7
closedIssues: 1019
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-28T09:06:37Z"
lastCommitAt: "2026-12-14T09:01:25Z"
lastReleaseAt: "2026-11-29T23:21:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 67
maintainers: ["mmhorda"]
openGraphImageUrl: "https://opengraph.githubassets.com/fb2bb6db03e870f5b1f92f507ca666fb6a4f028c33b7bb2531a9b9c5c45043dc/mmhorda/eclipse"
---

# Eclipse

**A personal AI agent that runs on your machine and answers to you.** One Rust binary — a
full-screen terminal interface, a loopback dashboard, and a gateway that keeps both up. It talks to
any OpenAI-compatible endpoint, a local server or one you pay for, and keeps the sessions, the
memory, the skills and the files it works on in a single directory you own.

No account, no service in the middle, no telemetry, and no endpoints or keys baked into the binary.
The one request it makes that is neither a model call nor yours is a daily update check, and
`[update] check = "off"` turns that off too.
