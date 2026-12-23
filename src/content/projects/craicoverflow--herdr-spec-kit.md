---
repo: "craicoverflow/herdr-spec-kit"
name: "herdr-spec-kit"
description: "Spec-driven development skills and a model-tiered task runner for agents in Herdr Core"
readmeQualityOk: true
url: "https://github.com/craicoverflow/herdr-spec-kit"
homepage: "https://skills.phelanenda.com"
language: "Python"
languages: ["Python"]
languagePcts: [76]
topics: ["claude-code", "claude-code-plugin", "claude-skills", "herdr", "spec-driven-development"]
stars: 14
forks: 3
openIssues: 10
closedIssues: 10
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-11-30T20:39:02Z"
lastCommitAt: "2026-12-23T10:41:56Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 47
maintainers: ["craicoverflow"]
openGraphImageUrl: "https://opengraph.githubassets.com/737d81e70ae870e5d9da2afce12baff8ae3383a22f05f2d0adb0932bfc79f655/craicoverflow/herdr-spec-kit"
---

# herdr-spec-kit

Spec-driven development skills and a task runner for agents in [Herdr](https://herdr.dev).

An idea becomes a spec, the spec becomes a plan and a tasks file, and a Herdr-aware coordinator
dispatches each task, serially and in dependency order, to the cheapest capable model. It checks a
gate, on failure resumes the same agent's session one effort level up with a debugging protocol, then has a cheap triage agent classify the failure before it escalates (at most 3 worker attempts), and records status in the tasks file. It drives agents with the Herdr Core
`hc` CLI. Each task agent is a sub-agent of the coordinator (`hc run --parent`), so it nests under
the coordinator in the agents list and has no tab of its own. Agents never create new spaces. They
report by writing a file with an `hsk` command, and the coordinator wakes once when the agent's turn
ends. It does not depend on `herdr-task`.

## Install

The skills are plain [Agent Skills](https://agentskills.io) in `skills/<name>/SKILL.md`. Each provider package is a thin
manifest that points at that one folder:
