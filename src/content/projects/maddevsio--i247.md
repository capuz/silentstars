---
repo: "maddevsio/i247"
name: "i247"
description: "Software factory inside T3 Code and Orca: you set goals and rules, your coding agents plan, build, review and deliver the work."
readmeQualityOk: true
url: "https://github.com/maddevsio/i247"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["agent-orchestration", "agent-orchestrator", "autonomous-coding", "claude-code", "codex", "coding-agents", "multi-agent", "orca-ade", "orca-ide", "software-factory"]
stars: 9
forks: 3
openIssues: 12
closedIssues: 603
watchers: 0
contributors: 9
recentReleases: 7
createdAt: "2026-11-10T17:05:37Z"
lastCommitAt: "2026-12-25T14:23:42Z"
lastReleaseAt: "2026-12-25T14:25:32Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 64
maintainers: ["i247-automation[bot]", "blitz-1306"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca90c19ae6208932163db5ade83c6640055a48d98cdbcf4a3be528ad06abc1f3/maddevsio/i247"
---

# Изделие 247

**Изделие 247** (*Izdeliye 247*, “Product No. 247”) provides portable project configuration, dynamic rules, sensors, plugins and CLI tools for running a 24/7 agent factory. People set direction, and agents follow a shared workflow that turns approved GitHub issues into tested pull requests with independent review and product acceptance.

Supported agent development environments (ADEs) run and coordinate the agents.

## Prerequisites

- Node.js 22.13 or newer and npm. See the [tested runtime range](https://github.com/maddevsio/i247/blob/HEAD/docs/runtime.md).
- Git 2.36 or newer and GNU Make 3.81 or newer (`gmake` on macOS if needed).
- GitHub CLI (`gh`) 2.45.0 or newer, authenticated for the target repository.
- Required CI in the target repository. [Manual CI contract](https://github.com/maddevsio/i247/blob/HEAD/docs/manual-ci.md)

For T3 workflows, install T3 Code and its CLI, grant access to the target checkout,
and install and authenticate the configured agent providers.
