---
repo: "gwhizoftv/4horsemen"
name: "4horsemen"
description: "Four Horsemen: a multi-agent multi-LLM consensus engine for autonomous software development. Run it with coord."
readmeQualityOk: true
url: "https://github.com/gwhizoftv/4horsemen"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
stars: 12
forks: 0
openIssues: 21
closedIssues: 168
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-08-11T07:52:11Z"
lastCommitAt: "2026-12-29T21:55:13Z"
lastReleaseAt: "2026-10-12T19:41:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 98
undervaluedScore: 54
maintainers: ["gwhizoftv", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9018b8d7fa02aa8161df93493e3375ddc502e8fe4cf736fc7674cf19207647f2/gwhizoftv/4horsemen"
---

# Four Horsemen

**Multi-agent CLI/LLM consensus engine and workflow driver for autonomous software development.**

Four Horsemen (`4horsemen`) run by using its `coord` command, short for coordinator.

    [](https://github.com/gwhizoftv/4horsemen/blob/HEAD/LICENSE)

Instead of trusting a single model with a change, give a team of coding agents
the same GitHub issue. Four Horsemen runs Claude Code, Codex, Grok Build, Antigravity
and Meta's Muse Code in separate Git clones, coordinates their plans, plan reviews, competitive implementations and peer code reviews, and verifies
the exact commits they submit before publishing a pull request. You choose the
agents, the project's checks, and when to intervene.

## How it works

The artwork is an overview; the default **consensus** profile works as follows:
