---
repo: "hiroyaiizuka/tco"
name: "tco"
description: "TaskChute for Obsidian CLI - AI agent friendly CLI tool for interacting with TaskChute plugin data"
originalDescription: "TaskChute for Obsidian CLI - AI agent friendly CLI tool for interacting with TaskChute plugin data"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/hiroyaiizuka/tco"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-27T00:44:55Z"
lastCommitAt: "2026-12-01T23:50:19Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 32
maintainers: ["hiroyaiizuka"]
openGraphImageUrl: "https://opengraph.githubassets.com/3494cf40dd86b7943708fa63d31627bcfd9a06a2da6545725cd081e40eee2ef8/hiroyaiizuka/tco"
---

# tco - TaskChute for Obsidian CLI

A CLI tool that lets AI agents (Claude Code, Cline, Codex, etc.) operate on task data from the [TaskChute for Obsidian](https://github.com/hiroyaiizuka/taskchute-for-obsidian) (Obsidian plugin) via the command line.

Runs fully locally with no network communication. It reads and writes files inside the Obsidian Vault directly.

## Features

- Operate TaskChute Plus data in an Obsidian Vault from the command line
- JSON output mode (`--json`) for AI agent integration
- List, add, move, and delete tasks
- Start and finish tasks (running and completed tasks also appear in `tco list` and in the TaskChute view in Obsidian)
- Convert tasks into routines (recurring tasks)
- Set and clear reminders
- Safe data changes through atomic operations (rolled back on failure)

## Installation

### Prerequisites

- Node.js 18 or later
- npm
- A Vault with [Obsidian](https://obsidian.md/) and the [TaskChute for Obsidian](https://github.com/hiroyaiizuka/taskchute-for-obsidian) plugin installed

### Install from source

```bash
git clone https://github.com/hiroyaiizuka/tco.git
cd tco
npm install
npm run build
```
