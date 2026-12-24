---
repo: "maxence-lefebvre/priory"
name: "priory"
description: "Build your own agent factory: agentic workflows as files in git, run by a daemon on machines you own, with a person on every irreversible step."
readmeQualityOk: true
url: "https://github.com/maxence-lefebvre/priory"
homepage: "https://maxence-lefebvre.github.io/priory/"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 10
forks: 0
openIssues: 4
closedIssues: 11
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-17T14:45:32Z"
lastCommitAt: "2026-12-24T10:26:31Z"
lastReleaseAt: "2026-11-25T06:51:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 57
maintainers: ["maxence-lefebvre"]
openGraphImageUrl: "https://opengraph.githubassets.com/cd921d96573e561c732b2f34006c86782aabafe3c8b366ec7a047b1b192da826/maxence-lefebvre/priory"
---

**Build your own agent factory.** Agentic workflows as files in git, run by a daemon on machines you own, with a person on every irreversible step.

Priory runs coding agents, such as Claude Code and Codex, on machines you own. It turns a labelled
issue, a Slack message, a webhook, a schedule or a request you type into a task, and carries the
task through a workflow you wrote, usually to a pull request that a person merges.

## The problem it solves

Running one coding agent is easy. Keeping several moving while nobody watches is not: they wait on
CI and reviews, crash, and ask questions in terminals nobody reads.

Priory does that work in deterministic code, not in a coordinator agent that spends tokens on every poll:

- An agent that waits holds no process. The daemon resumes its session when the event arrives.
- Every question lands on one list, the desk, with options and a recommendation. Answer it in the
  web view, the command line or on a pull request's page.
- `priory check` refuses a workflow that, say, pushes code with no person's approval.
- Every step's outcome, tokens and time are recorded, and spend caps stop a factory that overspends.
