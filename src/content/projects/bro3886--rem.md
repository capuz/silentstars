---
repo: "BRO3886/rem"
name: "rem"
description: "Apple Reminders CLI for macOS, written in Go: native tags, subtasks, flags, shared lists, natural-language dates, JSON/CSV export, and AI agent skills. Sub-200ms reads and writes via EventKit."
readmeQualityOk: true
url: "https://github.com/BRO3886/rem"
homepage: "https://rem.sidv.dev"
language: "Go"
languages: ["Go"]
languagePcts: [67]
topics: ["cli", "eventkit", "go", "macos", "reminders", "agent-skills", "ai-agents", "apple-reminders", "cli-tool", "homebrew"]
stars: 163
forks: 12
openIssues: 4
closedIssues: 26
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2026-02-08T19:39:03Z"
lastCommitAt: "2026-12-21T19:45:13Z"
lastReleaseAt: "2026-03-04T09:11:37Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 39
maintainers: ["BRO3886", "justincampbell", "Leksat"]
openGraphImageUrl: "https://opengraph.githubassets.com/6330ea102a024ea6133752a70019b404a05310a1da3b639a3a942f32f810aa1a/BRO3886/rem"
---

# rem — CLI for Apple Reminders

`rem` is a fast CLI for macOS Reminders. Sub-200ms reads and writes via EventKit, natural language dates, import/export, and AI agent skills — all in a single binary.

**[Documentation](https://rem.sidv.dev)** | **[Architecture](https://rem.sidv.dev/docs/architecture/)** | **[LLM docs](https://rem.sidv.dev/llms.txt)** | **[go-eventkit](https://github.com/BRO3886/go-eventkit)**

## Features

- **Sub-200ms reads AND writes** — EventKit via cgo (go-eventkit), direct memory access, no IPC
- **Single binary** — EventKit compiled in via cgo, no helper processes
- **Natural language dates & all-day dues** — `tomorrow`, `next friday at 2pm`, `in 3 hours`, `eod`; date-only values (`2026-03-01`) or `--all-day` save as true all-day reminders
- **20 commands** — full CRUD, search, stats, overdue, upcoming, interactive mode
- **Multiple output formats** — table, JSON, plain text
- **Native tags** — `#hashtag` in titles or `--tags` flag, stored as real Reminders.app tags
- **Subtasks** — nest reminders one level deep via `rem update <id> --parent <parent-id>`
- **Recurrence & end limits** — daily, weekly, monthly, yearly schedules with `--repeat-until` or…
