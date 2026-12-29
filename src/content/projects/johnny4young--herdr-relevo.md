---
repo: "johnny4young/herdr-relevo"
name: "herdr-relevo"
description: "A Herdr layout for coding agents across several Claude accounts: quotas, a PR and worktree Inbox, line review, handoffs and agent time per ticket"
readmeQualityOk: true
url: "https://github.com/johnny4young/herdr-relevo"
homepage: "https://johnny4young.github.io/herdr-relevo/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["herdr-layout", "herdr-mod"]
stars: 6
forks: 0
openIssues: 20
closedIssues: 51
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-01T13:35:35Z"
lastCommitAt: "2026-12-29T14:34:42Z"
lastReleaseAt: "2026-11-02T19:40:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 62
maintainers: ["johnny4young"]
openGraphImageUrl: "https://opengraph.githubassets.com/1f45a2b52a3840728a1d5bd6a3ab4e16443deece6e4b4a3bae7166d09fa10bd8/johnny4young/herdr-relevo"
---

# Relevo

A Herdr Desktop layout for running coding agents across multiple accounts:

- **Multi-account quota tracking, routing and handoff:** tracks 5h/7d Claude quotas alongside Codex and Antigravity usage, routes new work away from full or near-full Claude accounts (`QUOTA_STRATEGY`), and hands off active sessions between Claude accounts.
- **Cross-provider Second opinion, Deep review and dual-agent Runs:** runs Second opinion on uncommitted local changes in an isolated worktree snapshot with the repo's tests (Claude ↔ Codex) without interrupting the writer, runs multi-provider Deep reviews on whole PRs, and chains writer → checks → reviewer Runs.
- **Per-ticket time and token ledger:** records agent time per ticket/branch (`ledger.jsonl`) and tracks token usage per session and run.

It also includes a Reviews panel to answer waiting agents and triage PRs, a diff review pane that sends line, range and file comments back to the agent, Spaces grouped by folder, and alerts when CI or reviews change.
