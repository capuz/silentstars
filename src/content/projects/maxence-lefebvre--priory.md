---
repo: "maxence-lefebvre/priory"
name: "priory"
description: "Build your own agent factory: agentic workflows as files in git, run by a daemon on machines you own, with a person on every irreversible step."
readmeQualityOk: true
url: "https://github.com/maxence-lefebvre/priory"
homepage: "https://maxence-lefebvre.github.io/priory/"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
stars: 10
forks: 0
openIssues: 4
closedIssues: 12
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-17T14:45:32Z"
lastCommitAt: "2026-12-26T20:18:41Z"
lastReleaseAt: "2026-11-25T06:51:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 58
maintainers: ["maxence-lefebvre"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd921d96573e561c732b2f34006c86782aabafe3c8b366ec7a047b1b192da826/maxence-lefebvre/priory"
---

**Run coding agents on machines you own, and answer them in one place.**

Priory is for a developer or a small team that wants Claude Code or Codex to work on issues while
nobody watches a terminal. It turns a labelled issue, a Slack message, a webhook, a schedule or a
line you type into a task. It carries the task through a workflow you wrote as files in git,
usually to a pull request that a person merges.

## What is different

- Code schedules and models judge. The daemon is ordinary code. An agent that waits on checks, a
  review or your answer holds no process, and the daemon resumes its session when the event
  arrives.
- Every question lands on the Desk, with options and a recommendation. Answer in the web view,
  on a phone, with `priory answer`, or on the pull request's page.
- A workflow is checked before it runs. Each step declares who decides it and what it changes.
  `priory check` refuses a workflow that reaches an irreversible step with no person's approval,
  unless the file marks the step `autonomous` and gives a reason.
- You see what it costs. Priory records each step's outcome, tokens and time. Spend caps per
  task, day or week make a task wait for you.
