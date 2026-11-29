---
repo: "worca-org/worca"
name: "worca"
description: "Workflow Orchestration for Agents"
readmeQualityOk: true
url: "https://github.com/worca-org/worca"
homepage: "https://worca.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [94]
stars: 69
forks: 30
openIssues: 117
closedIssues: 475
watchers: 2
contributors: 27
recentReleases: 6
createdAt: "2026-03-07T23:05:54Z"
lastCommitAt: "2026-11-29T11:27:06Z"
lastReleaseAt: "2026-09-17T07:13:02Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 51
maintainers: ["crackbrain-ed", "Bulibas", "SinishaDjukic"]
openGraphImageUrl: "https://opengraph.githubassets.com/3f4c38bbea0bb8fcd2209d1af2c0e2165076df05346c77d2446251354a9025fd/worca-org/worca"
---

> **Note**
>
> This project will soon move to a new organization: [github.com/worca-org](https://github.com/worca-org).

# Worca

Worca turns a task into reviewed, merge-ready work. You describe the change, and a
deterministic pipeline of coding agents clarifies, plans, implements and reviews it,
looping until the review is clean. Each run works on its own git branch, so your
checkout stays untouched and finished work arrives as a pull request.

Agents run on Claude Code by default, or (beta) on Codex, the GitHub Copilot CLI, Cursor,
Gemini CLI, Goose, OpenCode or Qwen Code. You drive Worca from a web UI, a CLI, a `/worca`
skill inside Claude Code, or a chat on Telegram, Slack, Discord or Teams.
