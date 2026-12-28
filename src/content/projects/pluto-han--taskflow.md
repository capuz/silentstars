---
repo: "pluto-han/TaskFlow"
name: "TaskFlow"
description: "Advanced TODO list for personal/team task management."
readmeQualityOk: true
url: "https://github.com/pluto-han/TaskFlow"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [58, 24]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-10-24T20:33:22Z"
lastCommitAt: "2026-12-28T14:23:39Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 67
undervaluedScore: 45
maintainers: ["pluto-han"]
openGraphImageUrl: "https://opengraph.githubassets.com/26fcace2bb0cfc251208b5ae63d00a72ee1f69cb8bd542ed3bad9c7f675b4d8e/pluto-han/TaskFlow"
---

**English** | [简体中文](https://github.com/pluto-han/TaskFlow/blob/HEAD/README_zh-CN.md)

# TaskFlow

TaskFlow is a self-hostable task management and DAG-first workspace built with Go, PostgreSQL, and React. It combines a dependency-aware workspace, real-time sync, AI agent/MCP tooling, daily planning, shared projects, recurring tasks, and Discord channel reminders.

[Open TaskFlow](https://taskflow.hancongzhang.com) · [Run locally](#run-locally) · [Report an issue](https://github.com/pluto-han/TaskFlow/issues)

## Features

**DAG Workspace.** Plan work across **Next** (derived ready queue with expandable downstream chains), nested **Folders** (multi-lane dependency rails and interactive ELK **Graph** with link mode and cycle detection), **Calendar** (Month / Week / Year), and a full-width **Done** logbook with a 12-week rhythm heatmap and Undo activity drawer. Changes sync in real time over SSE (`/api/v1/sync`).
