---
repo: "d-kavinraja/openbridge"
name: "openbridge"
description: "Openbridge - Run Claude Code, Codex, Antigravity, OpenCode, Gemini CLI, or serve mode on OpenCode models, signed-in CLIs, API keys, or local servers. OpenBridge starts a short-lived local gateway on 127.0.0.1, keeps your client tools and permissions in charge, and shuts down cleanly when you exit. Join Discord: https://discord.gg/JUuqgZZWH"
readmeQualityOk: true
url: "https://github.com/d-kavinraja/openbridge"
homepage: "https://d-kavinraja.github.io/openbridge/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [95]
topics: ["claude", "claude-code", "free", "free-tier", "llm-proxy", "openbridge", "opencode", "local-gateway", "multi-model"]
stars: 115
forks: 34
openIssues: 13
closedIssues: 109
watchers: 0
contributors: 38
recentReleases: 6
createdAt: "2026-12-15T17:24:22Z"
lastCommitAt: "2026-12-29T11:57:45Z"
lastReleaseAt: "2026-12-27T14:05:39Z"
status: "newborn"
tags: ["needs_contributors", "release_machine"]
healthScore: 98
undervaluedScore: 40
maintainers: ["d-kavinraja", "github-actions[bot]", "guobingke"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1498124615/65e2e383-6cbc-401f-80db-35e6284072a8"
discussionCount: 3
---

**Every coding client. Your connected models.**

Zero config. Zero runtime dependencies. Zero keys to paste.

[Website](https://d-kavinraja.github.io/openbridge/) · [Installation](https://github.com/d-kavinraja/openbridge/blob/HEAD/docs/installation.md) · [Architecture](https://github.com/d-kavinraja/openbridge/blob/HEAD/docs/architecture.md) · [Troubleshooting](https://github.com/d-kavinraja/openbridge/blob/HEAD/docs/troubleshooting.md) · [Contributing](https://github.com/d-kavinraja/openbridge/blob/HEAD/CONTRIBUTING.md) · [Security](https://github.com/d-kavinraja/openbridge/blob/HEAD/SECURITY.md) · [Code of Conduct](https://github.com/d-kavinraja/openbridge/blob/HEAD/CODE_OF_CONDUCT.md)

---

OpenBridge starts a small local proxy, points your client at it, and tears it down
when the client exits. Every provider you already connected in **OpenCode** —
including the free OpenCode Zen tier — shows up in `/model`, and each session
remembers its own pick. Claude Code is the default client; `--source` pairs any
supported client with any signed-in CLI, API key, or local server instead (see
[Use any client with any signed-in CLI](#use-any-client-with-any-signed-in-cli)).
