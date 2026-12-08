---
repo: "dandaka/skills"
name: "skills"
description: "Claude Code skills collection"
readmeQualityOk: true
url: "https://github.com/dandaka/skills"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [61, 26]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-17T18:49:26Z"
lastCommitAt: "2026-12-08T13:33:53Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 71
undervaluedScore: 41
maintainers: ["dandaka"]
openGraphImageUrl: "https://opengraph.githubassets.com/c48ae3c7c26fcdb54cf74f5041a59f214095d45c0265b1ad84b94143f8238d03/dandaka/skills"
---

# Claude Code Skills

Custom skills for [Claude Code](https://docs.anthropic.com/en/docs/claude-code). Each skill is a reusable capability invoked via `/skill-name` in the Claude Code CLI.

## Setup

1. Place this `skills/` directory under `~/.claude/skills/`
2. Create `~/.claude/.env` with the required credentials (see below)
3. Claude Code automatically loads env vars from `~/.claude/.env`
4. Machine-specific, non-secret config that a skill needs (e.g. which Chrome profile listens on which CDP port for `real-browser`) goes in `~/.claude/<skill>.local.md`; see the skill's `LOCAL.example.md`

## Environment variables

```bash
# ~/.claude/.env

# Google (for calendar, doc, mail skills)
GOOGLE_ACCOUNT=you@gmail.com

# Telegram (for telegram skill)
TELEGRAM_BOT_TOKEN=...
TELEGRAM_CHANNEL_ID=...

# Linear (for linear skill)
LINEAR_API_KEY=...
LINEAR_API_KEY_MOBICRAFT=...
LINEAR_API_KEY_AIFC=...

# Job search (for job-search skill)
JOB_SHEET_ID=...

# Google Drive (for blog-sync-video-src skill)
GDRIVE_BLOG_FOLDER_ID=...
```
