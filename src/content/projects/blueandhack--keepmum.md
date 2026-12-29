---
repo: "blueandhack/keepmum"
name: "keepmum"
description: "Keep secrets and personal data on your Mac while you use Claude Code, Codex, Gemini CLI, the Antigravity CLI, pi or opencode. A local proxy masks them before a request leaves, and restores them in the reply."
readmeQualityOk: true
url: "https://github.com/blueandhack/keepmum"
homepage: "https://keepmum.app"
language: "Python"
languages: ["Python"]
languagePcts: [76]
topics: ["apple-silicon", "claude-code", "codex", "data-loss-prevention", "llm-security", "macos", "opencode", "pii", "privacy", "proxy"]
stars: 91
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-26T05:41:56Z"
lastCommitAt: "2026-12-29T08:04:29Z"
lastReleaseAt: "2026-11-17T06:35:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 35
maintainers: ["blueandhack", "claude"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1433952528/ba0bab27-99e7-47c0-8da7-8097e20b77f6"
---

keepmum is a local proxy that sits between your coding agent (Claude Code, Codex, the Antigravity CLI, Gemini CLI, pi or opencode) and its model provider (Anthropic, OpenAI or Google). Before a request leaves your Mac, it finds secrets (API keys, tokens, passwords, private keys, connection strings) and, if you want, personal data (names, emails, phones, addresses, account numbers), and replaces each one with a placeholder such as `KEEPMUM_SECRET_7f3a9c2e`. When the model answers, keepmum puts the real values back, so your agent can still edit your `.env` file correctly, but the provider never sees what is in it.

Detection runs entirely on your Mac. Nothing is sent anywhere except the scanned request to the provider. The name comes from "keep mum": to say nothing about a secret.

> **Status: alpha.** The latest release is [0.1.0 alpha 15](https://github.com/blueandhack/keepmum/releases/tag/v0.1.0a15) (Nov 24, 2026); the first, 0.1.0 alpha 1, came out on Nov 3. keepmum works end to end, but it has not been audited, and things will change. Treat it as a safety layer, not a guarantee. See [Limitations](#limitations).
