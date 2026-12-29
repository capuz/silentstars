---
repo: "softspark/ai-toolkit"
name: "ai-toolkit"
description: "Professional-grade AI coding toolkit: 94 skills, 44 agents, multi-platform (Claude, Cursor, Windsurf, Copilot, Gemini, Cline, Roo Code, Aider, Augment, Antigravity, Codex CLI, opencode)."
readmeQualityOk: true
url: "https://github.com/softspark/ai-toolkit"
homepage: "https://softspark.eu"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [68, 31]
topics: ["ai-agents", "ai-skills", "anthropic", "claude", "claude-code", "cline", "codex", "copilot", "cursor", "gemini"]
stars: 185
forks: 21
openIssues: 0
closedIssues: 6
watchers: 4
contributors: 3
recentReleases: 0
createdAt: "2026-03-26T10:02:59Z"
lastCommitAt: "2026-12-29T22:50:03Z"
lastReleaseAt: "2026-04-07T10:56:50Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 100
undervaluedScore: 37
maintainers: ["softspark"]
openGraphImageUrl: "https://opengraph.githubassets.com/6967ccc0e036726ba8da555ec5dd41d6b542c72e283358bff1b9e89e83d73784/softspark/ai-toolkit"
fundingLinks: ["CUSTOM:https://softspark.eu"]
---

# ai-toolkit

> AI coding toolkit with machine-enforced safety, 119 skills, 44 agents, lifecycle hooks, persona presets, opt-in plugin packs, and benchmark tooling.

## What's New in v6.11.0

- **A project can set its own limits and gates.** `.ai-toolkit/config.json` overrides single
  values such as file length or a gate's mode, with a written reason for each looser value,
  and can pin the exact toolkit version. `ai-toolkit gate run` checks file size and line
  length locally and in CI. Without the file nothing changes. See
  [Project settings](https://github.com/softspark/ai-toolkit/blob/HEAD/kb/reference/project-settings.md).
- **`ai-toolkit private-names` keeps names of private projects out of public repositories.**
  You list the names once; after `private-names install` the Git hooks of a repository refuse
  them. See [Private names check](https://github.com/softspark/ai-toolkit/blob/HEAD/kb/reference/private-names.md).
- **Project guard rules see through more shell forms.** Commands behind `if`, assignments,
  blocks, variables and `xargs` are found, and an argument the guard cannot resolve counts as
  a match, so a rule can now stop a line it let through before.
