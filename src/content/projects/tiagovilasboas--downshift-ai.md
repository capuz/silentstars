---
repo: "tiagovilasboas/downshift-ai"
name: "downshift-ai"
description: "Reduce token usage, optimize LLM costs, and route AI coding agents intelligently across Claude Code, Codex, Cursor, and other harnesses."
readmeQualityOk: true
url: "https://github.com/tiagovilasboas/downshift-ai"
homepage: "https://downshift-ai.vercel.app/"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["agent-harness", "ai-agents", "claude-code", "claude-code-hooks", "codex", "context-engineering", "cost-optimization", "cursor", "golang", "harness-engineering"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 14
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-06T22:18:34Z"
lastCommitAt: "2026-12-04T19:59:12Z"
lastReleaseAt: "2026-11-11T17:11:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 72
maintainers: ["tiagovilasboas", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a816b5bb22d05f744f9d0e98fa901833d3aeaaaafcadaccd511fd50bc7c239a4/tiagovilasboas/downshift-ai"
fundingLinks: ["GITHUB:https://github.com/tiagovilasboas"]
discussionCount: 0
---

# Downshift

### Cut the token waste in Claude Code, Codex and other coding agents.

AI coding agents spend much of their context on test logs, build output and status dumps, and every subagent runs on your main model unless something sets another. That burns tokens and fills the context window. Downshift is an open-source CLI that compacts supported command output before the agent reads it, with failures and exit codes kept: 72.8% fewer bytes on a 202-fixture benchmark. It also applies the model and effort chosen for each subagent, within the policy you declare. Single Go binary.

Works with coding harnesses including Claude Code and Codex CLI; integration capabilities and available models vary by harness and session.

[Get started](#get-started) · [Documentation](https://github.com/tiagovilasboas/downshift-ai/blob/main/docs/guides/install.md) · [Harness support](https://github.com/tiagovilasboas/downshift-ai/blob/main/docs/reference/harness-matrix.md) · [Evidence](#what-the-evidence-shows) · [Contributing](https://github.com/tiagovilasboas/downshift-ai/blob/main/CONTRIBUTING.md)
