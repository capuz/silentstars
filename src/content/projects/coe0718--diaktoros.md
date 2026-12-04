---
repo: "coe0718/diaktoros"
name: "diaktoros"
description: "Bounded autonomous maintenance for Hermes: triage issues, propose fixes, review PRs with a second-opinion shadow, gate on CI and policy, adjudicate disputes, recover stalled runs, never auto-merge. Isolated agents on separate GitHub identities or Apps, brokered writes, per-seat budgets, durable run state, Telegram alerts, and a desktop app."
readmeQualityOk: true
url: "https://github.com/coe0718/diaktoros"
homepage: "https://coe0718.github.io/diaktoros/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["hermes-agent", "hermes-agent-plugin", "hermes-plugin", "automation", "autonomous-agents", "hermes-agents"]
stars: 17
forks: 4
openIssues: 89
closedIssues: 1499
watchers: 0
contributors: 10
recentReleases: 9
createdAt: "2026-09-23T23:29:10Z"
lastCommitAt: "2026-12-04T03:42:13Z"
lastReleaseAt: "2026-11-24T01:50:39Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 58
maintainers: ["coe0718", "claude", "drey-coe1"]
openGraphImageUrl: "https://opengraph.githubassets.com/c14efeffa86de66de31ef0ae2b12f9a875d0d51e6301cb89fd1e4b95d135a6cf/coe0718/diaktoros"
---

# Diaktoros

**Bounded, autonomous software maintenance for Hermes.**

Diaktoros is a Hermes plugin that keeps a repository moving while you're away. One agent reviews pull requests; another fixes what it finds. New issues are triaged and small ones fixed automatically, red CI goes to the fixer first, a watchdog reports stalls, disputes go to an adjudicator, and rounds are capped. Deterministic Python, not a model, controls eligibility, capacity, retries and escalation. **The loop never merges.**

**Start here:** [Project site](https://coe0718.github.io/diaktoros/) · [Getting started](https://github.com/coe0718/diaktoros/blob/HEAD/docs/getting-started.md) · [How it works](https://github.com/coe0718/diaktoros/blob/HEAD/docs/concepts.md) · [Documentation map](https://github.com/coe0718/diaktoros/blob/HEAD/docs/README.md) · [Commands](https://github.com/coe0718/diaktoros/blob/HEAD/docs/commands.md)

## Why it exists

Coding agents now open pull requests faster than people can review them, and an agent that reviews and merges its own work is a liability, not a teammate. Diaktoros puts agents to work on a repository under rules a maintainer can read and audit:
