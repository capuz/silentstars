---
repo: "CedarLoom/cedarloom"
name: "cedarloom"
description: "Makes your coding agent plan, test and review its own work: a plugin with skills, a command line tool, an optional watcher that builds your issues, and an optional app."
readmeQualityOk: true
url: "https://github.com/CedarLoom/cedarloom"
homepage: "https://cedarloom.github.io/cedarloom/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["agent-skills", "ai-agents", "claude-code", "claude-code-plugin", "antigravity", "cli", "code-review", "codex", "coding-agents", "copilot-cli"]
stars: 8
forks: 0
openIssues: 57
closedIssues: 1743
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-15T07:50:23Z"
lastCommitAt: "2026-12-29T22:19:47Z"
lastReleaseAt: "2026-12-02T21:02:32Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine", "under_pressure"]
healthScore: 99
undervaluedScore: 63
maintainers: ["eikelandin", "cedarloom-release[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1458568505/7afa02cd-b098-48a9-9c7b-b664c5348201"
fundingLinks: ["GITHUB:https://github.com/eikelandin"]
---

# CedarLoom

**Label a ticket, get back a green pull request you can merge, and nothing risky happens without you.**

CedarLoom makes your coding agent plan, build and test a change and open the pull request. You use it in one of two ways:

- **In a chat:** type `/workflow` with a change in your agent, and follow it to the pull request ([quick start](#quick-start)). A second agent reviews the change first, unless it is a small one of plain docs text, and a critical change also gets a security review.
- **Unattended, with the watcher:** label a GitHub issue, and a program on your computer starts a worker that builds it and opens the pull request ([hand issues to workers](#hand-issues-to-workers-optional)). By default no agent reviews that change, at any risk: your project's checks decide. To [turn on reviews](https://cedarloom.github.io/cedarloom/guides/decide-how-much-gets-checked), set `flow.default` or add a `flow.select` rule.
