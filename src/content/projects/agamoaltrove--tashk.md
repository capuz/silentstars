---
repo: "agamoaltrove/tashk"
name: "tashk"
description: "tashk - bash-powered todo manager"
readmeQualityOk: true
url: "https://github.com/agamoaltrove/tashk"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-05-11T21:08:49Z"
lastCommitAt: "2026-12-15T09:54:59Z"
lastReleaseAt: "2026-12-15T09:58:45Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 16
maintainers: ["agamoaltrove"]
openGraphImageUrl: "https://opengraph.githubassets.com/af3b193fd5b140d2c1e61ca5fa126c5eadaaeb03771f737326a852e570c62fce/agamoaltrove/tashk"
---

# 🦆 tashk - bash-powered todo manager

**tashk** is a terminal task manager written entirely in **bash**.
The name is a portmanteau of **t**ask + b**ash** + tas**k** —
and yes, it sounds exactly like Daffy Duck saying *"task"*.
That's the point.

A deliberately minimalist tool that stays true to the shell philosophy:
text in, text out, composable with pipes and scripts.

Built as a hobby/learning experiment to explore what's possible
with pure bash — associative arrays, ANSI art, portable date handling,
and CSV as the storage format. No JSON, no databases, no npm install.

## Features

- **Task CRUD** — add, edit, delete, rename tasks and projects
- **Projects** — organize tasks with `@project` tags
- **Status tracking** — `TODO` / `DONE` with automatic timestamps
- **Due dates** — set deadlines, get visual warnings on overdue
- **Statistics** — per-project completion bars with overdue breakdown
- **Calendar** — monthly view of due tasks, auto-shows next month near month end
- **Colors** — full ANSI output, green for done, yellow for overdue, blue for projects
- **Portable** — auto-detects GNU date vs BSD date
- **No dependencies** — just bash 4+ and standard POSIX tools
