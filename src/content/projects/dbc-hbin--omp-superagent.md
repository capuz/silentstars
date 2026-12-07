---
repo: "dbc-hbin/omp-superagent"
name: "omp-superagent"
description: "An OMP-based superagent inspired by dsh-superagent."
readmeQualityOk: true
url: "https://github.com/dbc-hbin/omp-superagent"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [69, 30]
stars: 17
forks: 11
openIssues: 5
closedIssues: 4
watchers: 0
contributors: 9
recentReleases: 10
createdAt: "2026-11-13T16:03:15Z"
lastCommitAt: "2026-12-07T14:01:13Z"
lastReleaseAt: "2026-11-24T13:23:50Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 88
undervaluedScore: 54
maintainers: ["dbc-hbin", "Momentum96"]
openGraphImageUrl: "https://opengraph.githubassets.com/30e0b7de26e3dd96ca169b1eae17f5a63c07dbe5acf0a2e44d830589a7be9706/dbc-hbin/omp-superagent"
---

Connect Discord, Telegram, and Slack to <a href="https://github.com/can1357/oh-my-pi">oh-my-pi</a>
  for coding and project work from chat.

## What it does

- **Work directly or split by topic.** HEAD can answer and work in place. A lane keeps its own repository, OMP session, and model; ordinary replies stay in the bound topic.
- **Keep chat connected without keeping a model busy.** The Gateway persists intake and manages HEAD's lifecycle. OMP still owns sessions, tools, authentication, and approvals; no core fork is required.
- **Run lanes locally or on an [enrolled SSH worker](#add-a-remote-worker)**, reached through a dedicated forced-command key or your ordinary SSH login (such as Tailscale SSH). All configured owners are treated as one trusted operator. This is not a multitenant service or an OS sandbox.
