---
repo: "neoromantic/ai-usage"
name: "ai-usage"
description: "Local usage collector for Codex, Claude, Grok, and Hermes."
readmeQualityOk: true
url: "https://github.com/neoromantic/ai-usage"
homepage: "https://au.sergeybaus.com"
language: "Go"
languages: ["Go"]
languagePcts: [77]
topics: ["claude-code", "cli", "codex", "go", "sergeybaus-oss"]
stars: 10
forks: 2
openIssues: 12
closedIssues: 20
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-22T16:58:39Z"
lastCommitAt: "2026-12-12T21:24:50Z"
lastReleaseAt: "2026-09-25T21:27:22Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 91
undervaluedScore: 59
maintainers: ["neoromantic"]
openGraphImageUrl: "https://opengraph.githubassets.com/95f9ee20529600d963128386054ae5dcebd354f9db5a18c89e07e6bd9da67713/neoromantic/ai-usage"
---

ai-usage is one small binary for macOS, Linux, and Windows. The system scheduler runs it every 15 minutes. Each run reads what Claude Code, Codex, Grok, Antigravity, and Hermes record on disk, asks the installed tools for account and quota information, and exits. It skips unchanged logs and reads new lines in growing ones. See [what a collection reads](https://github.com/neoromantic/ai-usage/blob/HEAD/docs/collection.md). Machines that share a team key see each other through a small relay, which sees the numbers but not the names.
