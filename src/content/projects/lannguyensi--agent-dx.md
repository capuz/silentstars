---
repo: "LanNguyenSi/agent-dx"
name: "agent-dx"
description: "Monorepo workshop for agent-development tooling: orchestrator-workflow and okf-kit ship on npm; slop-detector is the AI-slop linter for PRs."
readmeQualityOk: true
url: "https://github.com/LanNguyenSi/agent-dx"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["agent-tools", "pr-review", "slop-detector", "ai-linting", "ast", "code-quality", "dx", "pre-commit", "typescript"]
stars: 6
forks: 1
openIssues: 3
closedIssues: 37
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-04-08T19:56:53Z"
lastCommitAt: "2026-12-15T10:03:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 64
maintainers: ["LanNguyenSi", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ade8460ee39da0dfacfd1e420887db2342e8e1e853889fb5a3164a5f6c7e77c/LanNguyenSi/agent-dx"
---

# agent-dx

AI coding agents write code quickly and are bad at the parts around it: a
ticket never says how anyone will know the work is right, an agent claims a
test passed without a trace, documentation drifts away from the code, and the
same tool frictions are hit again next week because nobody wrote them down.
`agent-dx` is a set of small, separate tools for teams that let agents do real
work in their repositories. Each one covers one step of that work, so you can
adopt one without the others.

## How the packages fit together

The packages follow the path a piece of work takes. The arrows out of
`orchestrator-workflow` show how its agent roles use the others, not a
dependency: every package installs and runs on its own. `friction-log` is fed
by a hook you install in your agent, not by `orchestrator-workflow`.
