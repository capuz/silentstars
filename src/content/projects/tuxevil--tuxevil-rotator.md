---
repo: "tuxevil/tuxevil-rotator"
name: "tuxevil-rotator"
description: "Multi-provider, multi-account AI proxy rotator with per-model routing, quota tracking, and provider compatibility. Non-technical setup: tell your AI agent to follow docs/agent-install-prompt.md."
readmeQualityOk: true
url: "https://github.com/tuxevil/tuxevil-rotator"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["ai", "ai-agent", "ai-agents", "antigravity", "claude-code", "codex", "hermes-agent", "openai-api", "openclaw", "pi-agent"]
stars: 88
forks: 16
openIssues: 0
closedIssues: 7
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-04-22T01:33:34Z"
lastCommitAt: "2026-12-07T12:35:39Z"
lastReleaseAt: "2026-04-29T00:32:21Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 99
undervaluedScore: 38
maintainers: ["tuxevil", "CyR1en", "javargasm"]
openGraphImageUrl: "https://opengraph.githubassets.com/889ee8963279950f7cdb3e6b3afaf47ea1ac934a63118332f24d497b7f02e7f7/tuxevil/tuxevil-rotator"
fundingLinks: ["KO_FI:https://ko-fi.com/tuxevil"]
discussionCount: 2
---

[View live telemetry stats](https://telemetry.tuxevil.com/stats)

# tuxevil-rotator

**Production-ready OpenAI-compatible gateway for multiple free-tier LLM providers.**

> **Not a developer? No manual steps needed.** Ask your AI agent (OpenCode, Codex, Claude Code, Cursor, Cline…) to: *"Install tuxevil-rotator following docs/agent-install-prompt.md"* — that file contains a ready-made copy-paste prompt (English and Spanish) that walks your agent through the whole installation, account logins, background service, and wiring your agent to it.

> **Container migration notice:** `ghcr.io/tuxevil/pi-antigravity-rotator` is deprecated. Use [`ghcr.io/tuxevil/tuxevil-rotator:latest`](https://github.com/tuxevil/tuxevil-rotator/pkgs/container/tuxevil-rotator) for new deployments. The legacy image remains available as a frozen compatibility reference; see the [migration guide](https://github.com/tuxevil/tuxevil-rotator/blob/HEAD/docs/migrating-from-pi-antigravity-rotator.md).

Multi-account load balancing, per-model quota routing, account health scoring, access control with Virtual Keys, and cost auditing — via a single local endpoint that any agent can use. Even with a single account.
