---
repo: "lictor-ai/stele"
name: "stele"
description: "Enforce your project's rules on coding agents: shown before each write, checked after it, verified in CI."
readmeQualityOk: true
url: "https://github.com/lictor-ai/stele"
homepage: "https://stele.lictorlabs.com"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["claude-code", "cli", "coding-agents", "developer-tools", "golang", "guidelines"]
stars: 8
forks: 0
openIssues: 30
closedIssues: 97
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-07-31T08:28:05Z"
lastCommitAt: "2026-12-14T19:56:24Z"
lastReleaseAt: "2026-11-12T14:06:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 60
maintainers: ["nacer-noubir", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/79f041d1e62fdb2e524e609a30f3af68018b99a55500bd456e95744468f9f12c/lictor-ai/stele"
---

# stele

**Make Claude Code and Codex follow your repository's rules.**

Write your rules once in `stele.md`. stele shows them to the agent before it writes,<br>
checks what it wrote, and checks again in CI.

[Website](https://stele.lictorlabs.com) ·
[Quick start](#quick-start) ·
[How it works](#how-it-works) ·
[Does it work?](#does-it-work) ·
[Codex](#codex) ·
[Writing stele.md](#writing-stelemd) ·
[CI](#ci-stele-check) ·
[Shared rules](#shared-rules-from-another-repository) ·
[Plugins](#plugins) ·
[Limits](#limits)

---

## Why stele

Rules in `CLAUDE.md` or `AGENTS.md` are guidance: nothing checks them. In [our eval](#does-it-work), with the rules in `CLAUDE.md`, the agent broke one in 3 of 8 runs of a task that pulls against it. stele flagged each break right after the write, and the agent fixed it.

stele puts each rule in front of the agent when it matters, and catches what slips through:

- **Before a write**, the agent is shown the rules for the file it is about to write.
- **After a write**, the lines it just wrote are checked against rules that have a regex check.
- **In CI**, `stele check` checks the changed files.

And it stays out of your way:
