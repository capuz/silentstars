---
repo: "humanfia/humanize"
name: "humanize"
description: "The agent flow system for token maxxing."
readmeQualityOk: true
url: "https://github.com/humanfia/humanize"
homepage: "https://humanfia.ai/humanize/"
language: "Python"
languages: ["Python"]
languagePcts: [76]
topics: ["agent", "harness", "system", "flow", "infra", "workflow", "ai-agents", "claude-code", "codex", "coding-agents"]
stars: 467
forks: 58
openIssues: 9
closedIssues: 38
watchers: 0
contributors: 20
recentReleases: 10
createdAt: "2026-07-24T00:15:19Z"
lastCommitAt: "2026-12-06T12:21:27Z"
lastReleaseAt: "2026-10-24T10:37:32Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 95
undervaluedScore: 29
maintainers: ["futrime", "FrankLeeeee", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2400b95ca3adf098b20265ffa92478b8ba53ccd6dce80968e8a6d17a1673c0c6/humanfia/humanize"
---

# Humanize _(hmz)_

The agent flow system for token maxxing.

Humanize is infrastructure, not a flow. A flow is a Python program that says what to ask and of
whom; Humanize is what it runs on. It schedules the many different nous a flow asks for -- a
nous is a harness, an account, a model and an effort -- gives each agent an environment to work
in, on this machine, over SSH, in a container or on a cluster, holds the whole run to one
budget, and keeps the record it can be resumed and traced from.

## Background

Where Humanize is going, which is not a measurement of where it is: one flow driving a million
agents in a million environments for a month, on one task. A task of that size is not
done by one model in one session, so what Humanize is built around is the scheduling: many
different nous, with retries and fallback from one to the next, on as many machines as the work
needs. It ships no flow of its own.
